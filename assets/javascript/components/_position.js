import { pgs } from "../_pgs.js";

const API = new WeakMap();

//# BUILD
// position['posStickyTwoWay']: the CSS keeps the element sticky under the visible header at --_position-stickyTopMax
// (header + --position-stickyGap). When the element is taller than the room between that top and the bottom of the
// screen, this writes --_position-stickyTop on every scroll: while it sits at its sticky top it moves with the
// content, clamped between the top under the header and the top that puts its bottom one gap above the bottom of
// the screen. So going down it follows the page until its bottom shows and stops there, going up it follows the
// page until its top shows and stops under the header. An element that fits, or that is not sticky (a project may
// set position: static on some screens), is left to the CSS
function PGS_position_build(element) {
    const controller = new AbortController();
    const { signal } = controller;
    let top = null;
    let lastY = window.scrollY;

    function setStates(tall, rectTop, maxTop, minTop) {
        pgs(element).state.toggle("stickyTall", tall);
        pgs(element).state.toggle("stuckTop", Math.abs(rectTop - maxTop) < 1);
        pgs(element).state.toggle("stuckBottom", tall && Math.abs(rectTop - minTop) < 1);
    }

    function clear() {
        top = null;
        element.style.removeProperty("--_position-stickyTop");
        ["stickyTall", "stuckTop", "stuckBottom"].forEach(state => pgs(element).state.remove(state));
    }

    function update() {
        const delta = window.scrollY - lastY;
        lastY = window.scrollY;

        const style = getComputedStyle(element);
        if (style.position !== "sticky") return clear();

        const maxTop = parseFloat(style.getPropertyValue("--_position-stickyTopMax")) || 0;
        const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--_header-heightScroll")) || 0;
        const gap = Math.max(0, maxTop - header);
        const minTop = window.innerHeight - element.offsetHeight - gap;
        const rectTop = element.getBoundingClientRect().top;

        // it fits: the CSS keeps it under the header
        if (minTop >= maxTop) {
            top = null;
            element.style.removeProperty("--_position-stickyTop");
            setStates(false, rectTop, maxTop, minTop);
            return;
        }

        // at its sticky top it moves with the content; anywhere else (before its container, at its end) the page
        // has placed it and it starts again from there
        const base = top !== null && Math.abs(rectTop - top) < 1 ? top - delta : rectTop;
        top = Math.min(maxTop, Math.max(minTop, base));
        element.style.setProperty("--_position-stickyTop", `${top}px`);
        setStates(true, element.getBoundingClientRect().top, maxTop, minTop);
    }

    const schedule = pgs.helper.rafThrottle(update);
    window.addEventListener("scroll", schedule, { passive: true, signal });
    window.addEventListener("resize", schedule, { signal });
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(element);
    schedule();

    function destroy() {
        // a stale instance (already replaced by a refresh) must not tear down the live one
        if (API.get(element) !== api) return;

        controller.abort();
        resizeObserver.disconnect();
        schedule.cancel();
        clear();
        API.delete(element);
    }

    const api = {
        element,
        update,
        destroy,
        refresh: () => {
            const live = API.get(element);
            if (live && live !== api) return live;
            destroy();
            PGS_position_init(element);
            return API.get(element);
        },
    };
    API.set(element, api);
}

//# INIT
function PGS_position_init(root = document) {
    pgs.helper.roots(root, "position", "position.init")
        .filter(element => !API.has(element) && pgs(element).option("position").contains("posStickyTwoWay"))
        .forEach(PGS_position_build);
}

pgs.helper.onDocumentReady(PGS_position_init);

//# API
function PGS_position_api(selector) {
    return API.get(selector);
}

export const PGS_position = {
    init: PGS_position_init,
    api: PGS_position_api
};
