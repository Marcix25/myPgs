import { pgs } from "../_pgs.js";

//# DROPDOWN
const API = new WeakMap();
const OPEN_DROPDOWNS = new Set();
const VIEWPORT_GAP = 8;
const SIDE_STATES = { top: "sideTop", right: "sideRight", bottom: "sideBottom", left: "sideLeft" };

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

// the open dropdown this one sits in, if any: a cascade changes its size when it opens in place
function getParentDropdown(dropdown) {
    const parent = dropdown.parentElement && pgs(dropdown.parentElement).closest("dropdown");
    return parent && API.get(parent)?.isOpen() ? parent : null;
}

// around the trigger: the side and the alignment dropdownPosition asks for, flipped and capped by drpFit
function placeAround(dropdown, trigger, content) {
    const { align } = getPosition(dropdown);
    // the side the content really ends up on, which the flips below may change from the requested one
    let { side } = getPosition(dropdown);
    const triggerRect = trigger.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;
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

    if (side === "left" && left < VIEWPORT_GAP) {
        left = triggerRect.right + VIEWPORT_GAP;
        side = "right";
    } else if (side === "right" && left + contentRect.width > viewportWidth - VIEWPORT_GAP) {
        left = triggerRect.left - contentRect.width - VIEWPORT_GAP;
        side = "left";
    }

    // drpFit: above or below, the panel goes to the other side when it does not fit on its own and the other has
    // more room. Still taller than the room on the side it ends on, it is capped to that room and scrolls (the
    // state capped, which drops the arrow: an arrow needs a panel that does not clip). On the left or the right it
    // is kept inside the screen instead, the arrow following the trigger. Without the option it stays where asked
    const fit = pgs(dropdown).option("dropdown").contains("drpFit");
    const vertical = side === "top" || side === "bottom";
    let capped = false;
    if (fit && vertical) {
        const below = viewportHeight - triggerRect.bottom - VIEWPORT_GAP * 2;
        const above = triggerRect.top - VIEWPORT_GAP * 2;

        if (side === "bottom" && contentRect.height > below && above > below) {
            side = "top";
            top = triggerRect.top - contentRect.height - VIEWPORT_GAP;
        } else if (side === "top" && contentRect.height > above && below > above) {
            side = "bottom";
            top = triggerRect.bottom + VIEWPORT_GAP;
        }

        const room = Math.max(0, Math.floor(side === "bottom" ? below : above));
        if (contentRect.height > room) {
            capped = true;
            content.style.setProperty("--_dropdown-maxBlockSize", `${room}px`);
            if (side === "top") top = triggerRect.top - room - VIEWPORT_GAP;
        }
    } else if (fit) {
        top = clamp(top, VIEWPORT_GAP, Math.max(VIEWPORT_GAP, viewportHeight - contentRect.height - VIEWPORT_GAP));
    }
    // a content longer than its own --dropdown-maxBlockSize scrolls too, the arrow given up: with the arrow the
    // panel does not clip, so the text would run out of it instead. Only a panel that reached that height: one
    // shorter than it is not clipped, and a child that only peeks out of it must not cost it its arrow
    if (fit && !capped && content.scrollHeight > content.clientHeight + 1) {
        const maxBlockSize = parseFloat(getComputedStyle(content).maxBlockSize);
        if (Number.isFinite(maxBlockSize) && contentRect.height >= maxBlockSize - 1) capped = true;
    }

    return { left, top, side, capped };
}

// drpCascade: beside the panel the dropdown sits in (beside its own row when it sits in none), as a submenu
// opens: on the side dropdownPosition asks for (right by default), on the other when it has no room there, its
// first row level with the row of the dropdown, and kept inside the screen from top to bottom. When it fits on
// neither side it returns null: the panel opens in place
function placeBeside(dropdown, content) {
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;
    const row = dropdown.getBoundingClientRect();
    const parentContent = dropdown.parentElement && pgs(dropdown.parentElement).closest("dropdown-content");
    const beside = parentContent ? parentContent.getBoundingClientRect() : row;
    const contentRect = content.getBoundingClientRect();
    const style = getComputedStyle(content);

    const onRight = beside.right + CASCADE_GAP;
    const onLeft = beside.left - CASCADE_GAP - contentRect.width;
    const fitsRight = onRight + contentRect.width <= viewportWidth - VIEWPORT_GAP;
    const fitsLeft = onLeft >= VIEWPORT_GAP;
    const order = getPosition(dropdown).side === "left" ? ["left", "right"] : ["right", "left"];
    const side = order.find(item => (item === "right" ? fitsRight : fitsLeft));
    if (!side) return null;

    let top = row.top - parseFloat(style.paddingTop) - parseFloat(style.borderTopWidth);
    let capped = false;
    const room = Math.max(0, Math.floor(viewportHeight - VIEWPORT_GAP * 2));
    if (contentRect.height > room) {
        capped = true;
        content.style.setProperty("--_dropdown-maxBlockSize", `${room}px`);
        top = VIEWPORT_GAP;
    } else top = clamp(top, VIEWPORT_GAP, viewportHeight - contentRect.height - VIEWPORT_GAP);

    return { left: side === "right" ? onRight : onLeft, top, side, capped };
}

function updatePosition(dropdown) {
    const data = API.get(dropdown);
    if (!data || !data.isOpen()) return;

    const { trigger, content } = data;
    // the cap of a previous pass is dropped first, and a cascade is taken out of the flow, so the panel is
    // measured at its own size
    content.style.removeProperty("--_dropdown-maxBlockSize");
    const wasInPlace = pgs(content).state.contains("inPlace");
    if (wasInPlace) pgs(content).state.remove("inPlace");

    let placement;
    if (pgs(dropdown).option("dropdown").contains("drpCascade")) {
        placement = placeBeside(dropdown, content);

        // no room on either side: the panel opens in place, under its trigger, and the panel around it grows
        if (!placement) {
            pgs(content).state.remove(...Object.values(SIDE_STATES), "capped");
            pgs(content).state.add("inPlace");
            const parent = getParentDropdown(dropdown);
            if (parent) updatePosition(parent);
            return;
        }

        if (wasInPlace) {
            const parent = getParentDropdown(dropdown);
            if (parent) updatePosition(parent);
        }
    } else placement = placeAround(dropdown, trigger, content);

    const { side, capped } = placement;
    let { left, top } = placement;
    pgs(content).state.toggle("capped", capped);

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

    // the viewport position the panel has to end up at
    const viewportLeft = Math.round(left);
    const viewportTop = Math.round(top);
    content.style.setProperty("--_dropdown-left", `${viewportLeft}px`);
    content.style.setProperty("--_dropdown-top", `${viewportTop}px`);

    // the panel is position: fixed, but an ancestor that is a containing block for fixed
    // descendants (container-type in WebKit, transform, filter, contain: paint) makes those
    // coordinates relative to that ancestor instead of the viewport. One measured pass corrects
    // it for any containing block: wherever the panel landed, move it by the difference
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
// repositioning it on every scroll
function pruneOpenDropdowns() {
    OPEN_DROPDOWNS.forEach(dropdown => {
        if (!dropdown.isConnected) OPEN_DROPDOWNS.delete(dropdown);
    });
}

// one frame at most, however many scroll/resize events arrive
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
    window.addEventListener("scroll", updateOpenDropdowns, true);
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
        const HOVER_AREA = pgs(DROPDOWN).option("dropdown").contains("drpCascade") ? DROPDOWN : TRIGGER;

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
