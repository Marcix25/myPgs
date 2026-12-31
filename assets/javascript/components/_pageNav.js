import { pgs } from "../_pgs.js";

const API = new WeakMap();

// the browser retries "scroll to #fragment" for a while after load if the target wasn't ready
// yet on the first pass (still true once a panel becomes visible and images further down
// shift the layout) — by the time it retries, the reader may already have scrolled elsewhere
// themselves, and the retry yanks them back. Captured once here, as early as this module
// runs, so the panel it names can still be selected below after the URL is stripped of it.
// Every root takes it once, on its own first init (loadHashTaken): a refresh() reads the URL as
// it is by then, so it can never force the hash the page was opened with back onto the reader
const loadHash = typeof window === "undefined" ? "" : window.location.hash;
const loadHashTaken = new WeakSet();
// only the roots of the first pass were in the page the hash was opened with: one an app mounts later
// reads the URL as it is by then
let firstPass = true;

const pageNavUtil = {
    // the name a panel is addressed by in the URL hash: its pageNavHash[...], or its own id when it has none.
    // With pageNavHash the hash names no element (the panel's id, if any, is another one), so the browser
    // has nothing to scroll to and none of the hash juggling below is needed; it is kept for a panel
    // addressed by its id, which the browser would otherwise scroll to while the page loads
    keyOf(panel) {
        return pgs(panel).data.getValueBrackets("pageNavHash") || panel.id;
    },

    // the name among `names` the hash stands for: the same one or, when nested, the longest one it lies under
    // (docs/api is under docs, docsearch is not)
    match(hash, names, nested) {
        if (names.includes(hash)) return hash;
        if (!nested) return null;
        return names.filter(name => name && hash.startsWith(`${name}/`)).sort((a, b) => b.length - a.length)[0] ?? null;
    },

    // the aria-current of a link: page when the hash is its own, true when what is open lies under it, so the
    // link of a section stays marked together with the one of the page inside it. null: no mark
    currentOf(name, hash) {
        if (!name || !hash) return null;
        if (hash === name) return "page";
        return hash.startsWith(`${name}/`) ? "true" : null;
    },

    mark(item, current) {
        if (current) item.setAttribute("aria-current", current);
        else item.removeAttribute("aria-current");
    },

    // what follows the name in the hash, one item per segment
    restOf(hash, name) {
        if (!name || !hash.startsWith(`${name}/`)) return [];
        return hash.slice(name.length).split("/").filter(Boolean).map(part => {
            try { return decodeURIComponent(part); } catch { return part; }
        });
    },

    // the hash of the URL as it is now, without the #
    liveHash() {
        return window.location.hash.slice(1);
    },

    // the name a link points at, null when it is not a link to a hash
    nameOf(item) {
        const href = item.getAttribute("href") || "";
        return href.startsWith("#") ? href.slice(1) : null;
    },

    // the hash of the list: none, unless pageNavHome[name] gives it one
    homeHashOf(pageNav) {
        return pgs(pageNav).data.getValueBrackets("pageNavHome") || "";
    },

    // the browser scrolls to the element whose id is in the hash: true when one exists
    hashNamesElement(key) {
        return Boolean(key && document.getElementById(key));
    },

    stripHash() {
        history.replaceState(history.state, "", window.location.pathname + window.location.search);
    },

    // replaceState never triggers a scroll on its own (only real navigation does), so removing
    // the fragment now leaves the browser nothing to retry-scroll to. Putting it straight back
    // is not as inert as it looks: while the page is still loading, a fragment that is in the URL
    // again is a fragment the browser has yet to scroll to, and it does so when the load ends,
    // yanking back a reader who had already started scrolling. So it goes back only once the page
    // has loaded, and only if nothing else has changed the URL or the panel in the meantime — a
    // reload or a bookmark still lands on the same panel, only the automatic scroll is skipped
    restoreHash(id, isCurrent, signal) {
        const put = () => {
            if (window.location.hash || !isCurrent()) return;
            history.replaceState(history.state, "", window.location.pathname + window.location.search + "#" + id);
        };

        if (document.readyState === "complete") put();
        else window.addEventListener("load", put, { once: true, signal });
    },
};

//# BUILD
// builds the instance of one pageNav root and returns its API, or null when its markup cannot be initialized
function PGS_pageNav_build(pageNav) {
    if (pgs(pageNav).option("pageNav").contains("pageNavLinksOnly")) return PGS_pageNav_buildLinks(pageNav);

    const nested = pgs(pageNav).option("pageNav").contains("pageNavNested");
    const homeHash = pageNavUtil.homeHashOf(pageNav);
    const { keyOf, liveHash, nameOf } = pageNavUtil;
    const panelsRoot = pgs(pageNav).querySelector("pageNav-panels");
    // every pageNav-list is its own <nav>: the desktop sidebar and the one inside the
    // mobile dialog both hold the same links, kept in sync together, so items are read
    // across every list at once instead of assuming there is only one
    const readItems = () => Array.from(pgs(pageNav).querySelectorAll("pageNav-list-item"));
    const items = readItems();
    const panelItems = panelsRoot ? Array.from(pgs(panelsRoot).querySelectorAll("pageNav-panels-content")) : [];

    if (!panelItems.length) {
        pgs.helper.warn("pageNav.init", "the pageNav has no pageNav-panels-content inside a pageNav-panels, so it was not initialized", pageNav);
        return null;
    }
    if (!items.length) {
        pgs.helper.warn("pageNav.init", "the pageNav has no pageNav-list-item, so it was not initialized", pageNav);
        return null;
    }

    // a pageNavHash that is also the id of an element brings the scroll back: the browser jumps to that element
    panelItems.forEach(panel => {
        const hash = pgs(panel).data.getValueBrackets("pageNavHash");
        if (hash && pageNavUtil.hashNamesElement(hash)) {
            pgs.helper.warn("pageNav.init", `pageNavHash[${hash}] is also the id of an element, so the browser scrolls to it when the page opens on that panel: give one of the two another name`, panel);
        }
    });

    const eventController = new AbortController();
    const { signal } = eventController;

    const nav = {
        panelsRoot,
        items,
        panelItems,
        // active is the mark of the one panel to show, matching the same convention tabs uses:
        // a panel already marked active in the markup is where a hashless load lands
        current: panelItems.find(panel => pgs(panel).state.contains("active")) || panelItems[0],
        // the hash the panels on screen were selected for. A navigation reaches select() once,
        // by whichever way arrives first: instance.select() applies the panel right away and
        // records the hash it just set, so the hashchange that hash raises finds it applied
        appliedHash: window.location.hash,
        // the same hash without the #, with what follows the name of the panel: kept rather than read from
        // the URL, which while the page loads may have been stripped of it
        openHash: "",
        // the URL was on the list just before this navigation. The state home does not say it: it stays on
        // while an app goes from the list to a page of its own, whose hash is not of this pageNav
        fromList: false,

        // the links of the current panel are the current page, unless the panels are out of sight: on the
        // first screen of pageNavDrillDown the list is alone, and no link stands for a page on screen. The
        // CSS decides when the panels hide, so this reads it rather than repeating the breakpoint
        markItems() {
            this.items = readItems(); // an app adds and removes links
            const key = keyOf(this.current);
            const open = nested && this.openHash.startsWith(`${key}/`) ? this.openHash : key;
            const listAlone = pgs(pageNav).state.contains("home") && this.panelsRoot.getClientRects().length === 0;
            this.items.forEach(item => {
                const current = listAlone ? null : pageNavUtil.currentOf(nameOf(item), open);
                pageNavUtil.mark(item, nested || current === "page" ? current : null);
            });
        },

        // a panel is addressed by its pageNavHash (or its own id), matched against an item's href
        // fragment, so no extra bookkeeping is needed to keep several lists and one panel set in agreement
        itemsFor(panelId) {
            return this.items.filter(item => nameOf(item) === panelId);
        },

        // home: the URL names no panel. The current panel is still shown (a wide layout keeps it beside the
        // list), and the root carries the state home, which pageNavDrillDown reads on a narrow screen to show
        // the list on its own, as the first screen
        select(panelId, { resetScroll = true, home = false, hash = liveHash() } = {}) {
            const panel = this.panelItems.find(item => keyOf(item) === panelId);
            const wasHome = pgs(pageNav).state.contains("home");
            this.current = panel;
            this.appliedHash = window.location.hash;
            this.openHash = hash;

            // leaving the list for a panel: where the list was scrolled to is kept for the way back, and the
            // history entry of the panel is marked, so the back button knows the list is the entry before it
            if (wasHome && !home) {
                this.homeScroll = window.scrollY;
                if (window.location.hash && this.fromList) history.replaceState({ ...history.state, pgsPageNavFromHome: true }, "");
            }
            this.fromList = home && liveHash() === homeHash;
            pgs(pageNav).state.toggle("home", home);
            this.markItems();

            this.panelItems.forEach(item => pgs(item).state.toggle("active", item === panel));

            // closes whichever nav the reader just used when it lives inside a dialog (the
            // mobile "Browse docs" panel), the same way any other navigation should tidy up
            // after itself
            this.itemsFor(keyOf(panel)).forEach(item => item.closest("dialog[open]")?.close());

            if (resetScroll) window.scrollTo({ top: 0, behavior: "instant" });

            pgs.helper.dispatch(pageNav, "pgs:pageNav:change", {
                panel,
                items: this.itemsFor(keyOf(panel)),
                home,
                name: home ? null : keyOf(panel),
                rest: home ? [] : pageNavUtil.restOf(hash, keyOf(panel)),
            });
        },

        // back to the list: the URL no longer names a panel (the back button, or a back move of the browser
        // onto the entry of the list), and the page is scrolled where the list was left
        home() {
            if (pgs(pageNav).state.contains("home")) return;
            this.select(keyOf(this.current), { resetScroll: false, home: true });
            window.scrollTo({ top: this.homeScroll || 0, behavior: "instant" });
        },

        // the back button: the browser's own back when the list is the entry before this one, so the history
        // keeps one entry per screen; a panel opened from a link elsewhere (a bookmark, a shared link) has no
        // list before it, so the entry is turned into the list in place, and a further back leaves the page
        back() {
            if (history.state?.pgsPageNavFromHome) {
                history.back();
                return;
            }
            // a list with a name is an address of the app: unlike replaceState(), replace() raises the
            // hashchange its router listens to, and the one that brings this pageNav home
            if (homeHash) {
                window.location.replace(`#${homeHash}`);
                return;
            }
            history.replaceState(history.state, "", window.location.pathname + window.location.search);
            this.home();
        },

        idFromHash(hash) {
            const id = hash.slice(1);
            return id ? pageNavUtil.match(id, this.panelItems.map(keyOf), nested) : null;
        },

        fromHash() {
            return this.idFromHash(window.location.hash);
        },
    };

    window.addEventListener("hashchange", () => {
        const id = nav.fromHash();
        if (id && window.location.hash !== nav.appliedHash) nav.select(id);
        else if (!id && liveHash() === homeHash) nav.home();
        // on the list, or on a page of the app this pageNav knows nothing about
        if (!id) nav.fromList = liveHash() === homeHash;
    }, { signal });

    // a screen that turns wide or narrow shows or hides the panels beside the list: the marks follow. An
    // observer of the page rather than the resize event, so it reads the layout once it has settled
    const resizeObserver = new ResizeObserver(() => nav.markItems());
    resizeObserver.observe(document.documentElement);
    signal.addEventListener("abort", () => resizeObserver.disconnect());

    // every pageNav-back, the ones written later included
    pageNav.addEventListener("click", (event) => {
        if (!pgs(event.target).closest("pageNav-back")) return;
        event.preventDefault();
        nav.back();
    }, { signal });

    const destroy = () => {
        if (API.get(pageNav) !== api) return;
        eventController.abort();
        API.delete(pageNav);
    };

    const api = {
        element: pageNav,
        panels: nav.panelsRoot,
        select: (panelId) => {
            const name = panelId ? nav.idFromHash(`#${panelId}`) : null;
            if (!name) {
                throw pgs.helper.invalid("pageNav.select", `no pageNav-panels-content has the name (pageNavHash) or id "${panelId}"`);
            }
            window.location.hash = panelId;
            nav.select(name);
        },
        getCurrent: () => nav.panelItems.indexOf(nav.current),
        getCurrentPanel: () => nav.current,
        update: () => nav.markItems(),
        destroy,
        refresh: () => {
            const live = API.get(pageNav);
            if (live && live !== api) return live;
            destroy();
            return PGS_pageNav_build(pageNav) ?? undefined;
        },
    };
    API.set(pageNav, api);

    // the URL wins over whatever the markup already shows: a reload lands on the panel the
    // reader left, and the first pass never resets the scroll position it starts at. On the
    // first init of this root it reads the hash captured once at the top of this module, not
    // the live window.location.hash, which another pageNav root's own init pass may have
    // already stripped or restored by the time this one runs. Any later init of the same root
    // (a refresh), and any root mounted after the first pass, reads the live one, and leaves the
    // URL as it is
    const firstInit = firstPass && !loadHashTaken.has(pageNav);
    loadHashTaken.add(pageNav);
    const initialHash = (firstInit ? loadHash : window.location.hash).slice(1);
    const initialPanelId = nav.idFromHash(`#${initialHash}`);

    // only a hash that is also the id of an element makes the browser scroll: with pageNavHash the URL is left alone
    const juggleHash = initialPanelId && firstInit && pageNavUtil.hashNamesElement(initialHash);

    if (juggleHash) pageNavUtil.stripHash();
    nav.select(initialPanelId || keyOf(nav.current), { resetScroll: false, home: !initialPanelId, hash: initialHash });
    if (juggleHash) pageNavUtil.restoreHash(initialHash, () => keyOf(nav.current) === initialPanelId, signal);

    return api;
}

//# BUILD LINKS ONLY
// pageNavLinksOnly: the pages belong to the app. The module marks the links and says where the URL points; it
// touches neither the panels, nor the scroll, nor an open dialog
function PGS_pageNav_buildLinks(pageNav) {
    const { liveHash, nameOf } = pageNavUtil;
    const homeHash = pageNavUtil.homeHashOf(pageNav);
    const eventController = new AbortController();

    // marks the links and returns where the URL points, as the detail of the event
    const mark = () => {
        const hash = liveHash();
        const items = Array.from(pgs(pageNav).querySelectorAll("pageNav-list-item"));
        const name = pageNavUtil.match(hash, items.map(nameOf).filter(Boolean), true);
        const home = hash === homeHash;

        items.forEach(item => pageNavUtil.mark(item, pageNavUtil.currentOf(nameOf(item), hash)));
        pgs(pageNav).state.toggle("home", home);

        return {
            panel: null,
            items: name ? items.filter(item => nameOf(item) === name) : [],
            home,
            name,
            rest: pageNavUtil.restOf(hash, name),
        };
    };

    window.addEventListener("hashchange", () => {
        pgs.helper.dispatch(pageNav, "pgs:pageNav:change", mark());
    }, { signal: eventController.signal });

    const destroy = () => {
        if (API.get(pageNav) !== api) return;
        eventController.abort();
        API.delete(pageNav);
    };

    const api = {
        element: pageNav,
        panels: null,
        select: (name) => {
            if (!name) throw pgs.helper.invalid("pageNav.select", "the name is empty");
            window.location.hash = name;
        },
        getCurrent: () => -1,
        getCurrentPanel: () => null,
        update: () => void mark(),
        destroy,
        refresh: () => {
            const live = API.get(pageNav);
            if (live && live !== api) return live;
            destroy();
            return PGS_pageNav_build(pageNav) ?? undefined;
        },
    };
    API.set(pageNav, api);

    // no event here: the app reads the first page from the URL by itself
    mark();

    return api;
}

function PGS_pageNav_init(root = document) {
    pgs.helper.roots(root, "pageNav").forEach((pageNav) => {
        if (API.has(pageNav)) return;

        PGS_pageNav_build(pageNav);
    });
}

pgs.helper.onDocumentReady(() => {
    PGS_pageNav_init();
    firstPass = false;
});

function PGS_pageNav_api(selector) {
    return API.get(selector);
}

export const PGS_pageNav = {
    init: PGS_pageNav_init,
    api: PGS_pageNav_api,
};
