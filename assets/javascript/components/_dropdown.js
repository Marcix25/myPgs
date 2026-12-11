import { pgs } from "../_pgs.js";

//# DROPDOWN
const API = new WeakMap();
const OPEN_DROPDOWNS = new Set();
const VIEWPORT_GAP = 8;
const SIDE_STATES = { top: "sideTop", right: "sideRight", bottom: "sideBottom", left: "sideLeft" };

// the top layer: the content is a manual popover, drawn above everything on the page (the header, a modal) and
// clipped by no overflow, whatever its ancestors are. Kept position: absolute there, its containing block is the
// document, so it scrolls with the page with no script. A browser with no popover keeps it absolute inside the
// dropdown
const TOP_LAYER = typeof HTMLElement !== "undefined" && Object.prototype.hasOwnProperty.call(HTMLElement.prototype, "popover");

function setTopLayer(content, on) {
    if (!TOP_LAYER || !content.hasAttribute("popover") || !content.isConnected) return;
    const isOn = content.matches(":popover-open");
    if (on && !isOn) content.showPopover();
    else if (!on && isOn) content.hidePopover();
}

function isDropdownContent(element) {
    return element instanceof Element && pgs(element).contains("dropdown-content");
}

function getDropdownTrigger(dropdown, content) {
    const children = Array.from(dropdown.children).filter(child => child !== content);
    const dropdownButton = pgs.helper.directChild(dropdown, "dropdown-button");

    return dropdownButton || children.find(child => !isDropdownContent(child)) || dropdown;
}

// only a direct child: the stylesheet hides and shows the content with a child combinator
// (_dropdown.scss), so a nested one would open in the script but never in the page
function getDropdownContent(dropdown) {
    return pgs.helper.directChild(dropdown, "dropdown-content");
}

function getPosition(dropdown) {
    const optionValue = pgs(dropdown).data.getValueBrackets("dropdownPosition");
    const raw = (optionValue || "bottom center").trim().toLowerCase();
    const parts = raw.split(/\s+/).filter(Boolean);
    const side = parts.find(part => ["top", "right", "bottom", "left"].includes(part)) || "bottom";
    const align = parts.find(part => ["top", "right", "bottom", "left", "center"].includes(part) && part !== side) || "center";

    return { side, align };
}

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

// the room a panel keeps from the trigger, or from the panel it opens beside
const CASCADE_GAP = VIEWPORT_GAP / 2;

// the content of the dropdown this one sits in, if any
function getParentContent(dropdown) {
    return dropdown.parentElement ? pgs(dropdown.parentElement).closest("dropdown-content") : null;
}

// a dropdown inside the content of another opens as a submenu, beside that panel (a cascade), with no option to
// write. A tooltip does not: it points at its own trigger wherever it sits
function isCascade(dropdown) {
    return !pgs(dropdown).option("dropdown").contains("drpTooltip") && Boolean(getParentContent(dropdown));
}

// the open dropdown this one sits in, if any: a cascade changes its size when it opens in place
function getParentDropdown(dropdown) {
    const parent = dropdown.parentElement && pgs(dropdown.parentElement).closest("dropdown");
    return parent && API.get(parent)?.isOpen() ? parent : null;
}

// around the trigger: the side and the alignment dropdownPosition asks for; on the left or the right it goes to
// the other side when it runs off the screen, above it goes below when it does not fit
function placeAround(dropdown, trigger, content) {
    const { align } = getPosition(dropdown);
    // the side the content really ends up on, which the flips below may change from the requested one
    let { side } = getPosition(dropdown);
    const triggerRect = trigger.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    let left = triggerRect.left + (triggerRect.width - contentRect.width) / 2;
    let top = triggerRect.bottom + VIEWPORT_GAP;

    if (side === "top" || side === "bottom") {
        top = side === "top"
            ? triggerRect.top - contentRect.height - VIEWPORT_GAP
            : triggerRect.bottom + VIEWPORT_GAP;

        if (align === "left") left = triggerRect.left;
        if (align === "right") left = triggerRect.right - contentRect.width;
    }

    if (side === "left" || side === "right") {
        left = side === "left"
            ? triggerRect.left - contentRect.width - VIEWPORT_GAP
            : triggerRect.right + VIEWPORT_GAP;
        top = triggerRect.top + (triggerRect.height - contentRect.height) / 2;

        if (align === "top") top = triggerRect.top;
        if (align === "bottom") top = triggerRect.bottom - contentRect.height;
    }

    // above, the content goes below when it does not fit on the screen and below has more room: past the top of the
    // page it could not be reached, while below the page grows and scrolls. Left or right, it is kept from going
    // past the top of the screen, the arrow still pointing at the trigger
    if (side === "top") {
        const viewportHeight = document.documentElement.clientHeight;
        const above = triggerRect.top - VIEWPORT_GAP * 2;
        const below = viewportHeight - triggerRect.bottom - VIEWPORT_GAP * 2;
        if (contentRect.height > above && below > above) {
            side = "bottom";
            top = triggerRect.bottom + VIEWPORT_GAP;
        }
    } else if (side === "left" || side === "right") {
        top = Math.max(top, VIEWPORT_GAP);
    }

    if (side === "left" && left < VIEWPORT_GAP) {
        left = triggerRect.right + VIEWPORT_GAP;
        side = "right";
    } else if (side === "right" && left + contentRect.width > viewportWidth - VIEWPORT_GAP) {
        left = triggerRect.left - contentRect.width - VIEWPORT_GAP;
        side = "left";
    }

    return { left, top, side };
}

// a cascade: beside the panel the dropdown sits in, as a submenu
// opens: on the side dropdownPosition asks for (right by default), on the other when it has no room there, its
// first row level with the row of the dropdown, and moved up when it runs off the bottom of the screen. When it
// fits on neither side it returns null: the panel opens in place
function placeBeside(dropdown, content) {
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;
    const row = dropdown.getBoundingClientRect();
    const beside = getParentContent(dropdown).getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const style = getComputedStyle(content);

    const onRight = beside.right + CASCADE_GAP;
    const onLeft = beside.left - CASCADE_GAP - contentRect.width;
    const fitsRight = onRight + contentRect.width <= viewportWidth - VIEWPORT_GAP;
    const fitsLeft = onLeft >= VIEWPORT_GAP;
    const order = getPosition(dropdown).side === "left" ? ["left", "right"] : ["right", "left"];
    const side = order.find(item => (item === "right" ? fitsRight : fitsLeft));
    if (!side) return null;

    const top = clamp(
        row.top - parseFloat(style.paddingTop) - parseFloat(style.borderTopWidth),
        VIEWPORT_GAP,
        Math.max(VIEWPORT_GAP, viewportHeight - contentRect.height - VIEWPORT_GAP)
    );

    return { left: side === "right" ? onRight : onLeft, top, side };
}

function updatePosition(dropdown) {
    const data = API.get(dropdown);
    if (!data || !data.isOpen()) return;

    const { trigger, content } = data;
    // a cascade is taken out of the flow first, so the panel is measured at its own size
    const wasInPlace = pgs(content).state.contains("inPlace");
    if (wasInPlace) pgs(content).state.remove("inPlace");
    setTopLayer(content, true);

    let placement;
    if (isCascade(dropdown)) {
        placement = placeBeside(dropdown, content);

        // no room on either side: the panel opens in place, under its trigger, and the panel around it grows
        if (!placement) {
            pgs(content).state.remove(...Object.values(SIDE_STATES));
            pgs(content).state.add("inPlace");
            setTopLayer(content, false);
            const parent = getParentDropdown(dropdown);
            if (parent) updatePosition(parent);
            return;
        }

        if (wasInPlace) {
            const parent = getParentDropdown(dropdown);
            if (parent) updatePosition(parent);
        }
    } else placement = placeAround(dropdown, trigger, content);

    const { side } = placement;
    let { left, top } = placement;

    const triggerRect = trigger.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const maxLeft = Math.max(VIEWPORT_GAP, viewportWidth - contentRect.width - VIEWPORT_GAP);
    left = clamp(left, VIEWPORT_GAP, maxLeft);

    // exposes the resolved side, as a pgs-state token on the content, so the arrow (or a
    // component built on dropdown) can point at the trigger purely in CSS, without recomputing
    // the layout itself
    const sideState = SIDE_STATES[side];
    if (!pgs(content).state.contains(sideState)) {
        pgs(content).state.remove(...Object.values(SIDE_STATES));
        pgs(content).state.add(sideState);
    }

    // the place on the screen the panel has to end up at. The panel is position: absolute inside the dropdown, so
    // it scrolls with the page as the suggestions of a search do, with no script on the scroll: its coordinates
    // are relative to the dropdown (or to whatever ancestor holds it). Written first as screen coordinates, one
    // measured pass moves it by the difference, for any containing block
    const viewportLeft = Math.round(left);
    const viewportTop = Math.round(top);
    content.style.setProperty("--_dropdown-left", `${viewportLeft}px`);
    content.style.setProperty("--_dropdown-top", `${viewportTop}px`);

    const placed = content.getBoundingClientRect();
    const deltaLeft = placed.left - viewportLeft;
    const deltaTop = placed.top - viewportTop;

    if (Math.abs(deltaLeft) > 0.5 || Math.abs(deltaTop) > 0.5) {
        content.style.setProperty("--_dropdown-left", `${Math.round(viewportLeft - deltaLeft)}px`);
        content.style.setProperty("--_dropdown-top", `${Math.round(viewportTop - deltaTop)}px`);
    }

    // where the trigger's center falls inside the panel, after the viewport clamp above may
    // have shifted it: an arrow placed at 50% would stop pointing at the trigger
    content.style.setProperty("--_dropdown-arrowLeft", `${Math.round(triggerRect.left + triggerRect.width / 2 - viewportLeft)}px`);
    content.style.setProperty("--_dropdown-arrowTop", `${Math.round(triggerRect.top + triggerRect.height / 2 - viewportTop)}px`);
}

// a dropdown removed from the page while open never gets a close: drop it here instead of
// repositioning it on every resize
function pruneOpenDropdowns() {
    OPEN_DROPDOWNS.forEach(dropdown => {
        if (!dropdown.isConnected) OPEN_DROPDOWNS.delete(dropdown);
    });
}

// one frame at most, however many resize and scroll events arrive. The scroll of the page needs nothing, the panel
// moves with it: only a box that scrolls inside the page (overflow: auto) moves the trigger away from the panel
const updateOpenDropdowns = pgs.helper.rafThrottle(() => {
    pruneOpenDropdowns();
    OPEN_DROPDOWNS.forEach(updatePosition);
});

function closeDropdown(dropdown) {
    const data = API.get(dropdown);
    if (!data || !data.isOpen()) return;

    Array.from(OPEN_DROPDOWNS)
        .filter(item => item !== dropdown && dropdown.contains(item))
        .forEach(closeDropdown);

    pgs(dropdown).state.remove("open");
    data.trigger.setAttribute("aria-expanded", "false");
    OPEN_DROPDOWNS.delete(dropdown);
    setTopLayer(data.content, false);

    // a cascade that was open in place leaves the panel around it shorter
    if (pgs(data.content).state.contains("inPlace")) {
        pgs(data.content).state.remove("inPlace");
        const parent = getParentDropdown(dropdown);
        if (parent) updatePosition(parent);
    }
}

function openDropdown(dropdown) {
    const data = API.get(dropdown);
    if (!data || data.isOpen()) return;

    Array.from(OPEN_DROPDOWNS).forEach(item => {
        const isAncestor = item !== dropdown && item.contains(dropdown);
        if (item !== dropdown && !isAncestor) closeDropdown(item);
    });

    pgs(dropdown).state.add("open");
    data.trigger.setAttribute("aria-expanded", "true");
    OPEN_DROPDOWNS.add(dropdown);
    updatePosition(dropdown);
}

function toggleDropdown(dropdown) {
    const data = API.get(dropdown);
    if (!data) return;

    if (data.isOpen()) closeDropdown(dropdown);
    else openDropdown(dropdown);
}

function isInsideAnyDropdown(target) {
    return Array.from(OPEN_DROPDOWNS).some(dropdown => dropdown.contains(target));
}

// the listeners that serve every dropdown on the page: registered once, when the module loads,
// so a later init() or refresh() cannot stack another copy of them
if (typeof document !== "undefined") {
    document.addEventListener("click", (event) => {
        pruneOpenDropdowns();
        if (isInsideAnyDropdown(event.target)) return;
        OPEN_DROPDOWNS.forEach(closeDropdown);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        OPEN_DROPDOWNS.forEach(closeDropdown);
    });

    window.addEventListener("resize", updateOpenDropdowns);
    window.addEventListener("scroll", (event) => {
        if (event.target === document || event.target === document.documentElement) return;
        updateOpenDropdowns();
    }, true);
}

function initializeDropdown(DROPDOWN) {
    if (API.has(DROPDOWN)) return;

    const CONTENT = getDropdownContent(DROPDOWN);
    if (!CONTENT) {
        pgs.helper.warn("dropdown.init", "a dropdown needs a dropdown-content as a direct child, skipped", DROPDOWN);
        return;
    }

    const TRIGGER = getDropdownTrigger(DROPDOWN, CONTENT);
    const controller = new AbortController();
    const { signal } = controller;
    let hoverCloseTimeout = 0;

    if (TOP_LAYER && !CONTENT.hasAttribute("popover")) CONTENT.setAttribute("popover", "manual");
    if (!TRIGGER.id) TRIGGER.id = pgs.helper.uniqueId("dropdown-btn");
    if (!CONTENT.id) CONTENT.id = pgs.helper.uniqueId("dropdown-panel");

    if (TRIGGER.matches("button") && !TRIGGER.hasAttribute("type")) {
        TRIGGER.setAttribute("type", "button");
    }

    TRIGGER.setAttribute("aria-haspopup", "true");
    TRIGGER.setAttribute("aria-controls", CONTENT.id);
    TRIGGER.setAttribute("aria-expanded", String(pgs(DROPDOWN).state.contains("open")));
    CONTENT.setAttribute("aria-labelledby", TRIGGER.id);

    function destroy() {
        // a stale instance (already replaced by a refresh) must not tear down the live one
        if (API.get(DROPDOWN) !== data) return;

        controller.abort();
        window.clearTimeout(hoverCloseTimeout);
        OPEN_DROPDOWNS.delete(DROPDOWN);
        API.delete(DROPDOWN);
    }

    const data = {
        element: DROPDOWN,
        trigger: TRIGGER,
        content: CONTENT,
        open: () => openDropdown(DROPDOWN),
        close: () => closeDropdown(DROPDOWN),
        toggle: () => toggleDropdown(DROPDOWN),
        // recompute where the panel sits, for when its content changed size without reopening
        reposition: () => updatePosition(DROPDOWN),
        destroy,
        refresh: () => {
            if (API.get(DROPDOWN) !== data) return API.get(DROPDOWN);

            destroy();
            initializeDropdown(DROPDOWN);
            return API.get(DROPDOWN);
        },
        isOpen: () => pgs(DROPDOWN).state.contains("open")
    };

    const HOVER = pgs(DROPDOWN).option("dropdown").contains("drpHover");

    //## click behavior
    // with drpHover the pointer opens and closes it: a click of the pointer does nothing, or it would close what
    // the hover just opened. The keyboard still toggles it: Enter and Space send a click with no detail
    TRIGGER.addEventListener("click", (event) => {
        if ((HOVER && event.detail > 0) || isDropdownContent(event.target)) return;
        event.preventDefault();
        toggleDropdown(DROPDOWN);
    }, { signal });

    //## Hover behavior
    if (HOVER) {
        const clearHoverCloseTimeout = () => {
            window.clearTimeout(hoverCloseTimeout);
        };

        // a cascade opens from its whole row, as a submenu does, not from its trigger alone
        const HOVER_AREA = isCascade(DROPDOWN) ? DROPDOWN : TRIGGER;

        HOVER_AREA.addEventListener("mouseenter", () => {
            clearHoverCloseTimeout();
            if (!API.get(DROPDOWN)?.isOpen()) openDropdown(DROPDOWN);
        }, { signal });

        CONTENT.addEventListener("mouseenter", clearHoverCloseTimeout, { signal });
        DROPDOWN.addEventListener("mouseleave", () => {
            hoverCloseTimeout = window.setTimeout(() => closeDropdown(DROPDOWN), 120);
        }, { signal });
    }

    API.set(DROPDOWN, data);

    if (data.isOpen()) OPEN_DROPDOWNS.add(DROPDOWN);
    updatePosition(DROPDOWN);
}

function PGS_dropdown_init(root = document) {
    pgs.helper.roots(root, "dropdown").forEach(dropdown => initializeDropdown(dropdown));
}

//# INIT
pgs.helper.onDocumentReady(PGS_dropdown_init);

//# API
function PGS_dropdown_api(selector) {
    return API.get(selector);
}

export const PGS_dropdown = {
    init: PGS_dropdown_init,
    api: PGS_dropdown_api
};
