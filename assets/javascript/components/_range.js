import { pgs } from "../_pgs.js";

const API = new WeakMap();

const SELECTOR = 'input[type="range"]';

//# BUILD
// keeps --_range-progress, the place of the value between min and max from 0 to 1, up to date on one
// slider: the pgs="range" track (see _formControls.scss) paints the part the thumb has passed from it, in every browser
function PGS_range_build(input) {
    const controller = new AbortController();
    const { signal } = controller;

    const update = () => {
        const min = parseFloat(input.min) || 0;
        const max = input.max === "" ? 100 : parseFloat(input.max);
        const span = max - min;
        const ratio = span > 0 ? (parseFloat(input.value) - min) / span : 0;

        input.style.setProperty("--_range-progress", String(Math.min(1, Math.max(0, ratio || 0))));
    };

    input.addEventListener("input", update, { signal });
    input.addEventListener("change", update, { signal });
    // a reset puts the value back after the event, so the slider is read once it has settled
    input.form?.addEventListener("reset", () => setTimeout(update), { signal });

    // a script that writes the value (input.value = 50, valueAsNumber, stepUp/stepDown) raises no event, so
    // the painted part would stay where it was while the thumb moves. Those writes are wrapped on this one
    // input (the prototype is left alone), and a change of min, max or value written as an attribute is
    // observed, so the track always follows the thumb
    const restore = [];
    for (const name of ["value", "valueAsNumber"]) {
        const native = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, name);
        Object.defineProperty(input, name, {
            configurable: true,
            get() { return native.get.call(this); },
            set(next) { native.set.call(this, next); update(); },
        });
        restore.push(() => delete input[name]);
    }
    for (const name of ["stepUp", "stepDown"]) {
        input[name] = function (...args) {
            HTMLInputElement.prototype[name].apply(this, args);
            update();
        };
        restore.push(() => delete input[name]);
    }
    const observer = new MutationObserver(update);
    observer.observe(input, { attributes: true, attributeFilter: ["min", "max", "value"] });
    update();

    const destroy = () => {
        if (API.get(input) !== api) return;
        controller.abort();
        observer.disconnect();
        restore.forEach(undo => undo());
        input.style.removeProperty("--_range-progress");
        API.delete(input);
    };

    const api = {
        element: input,
        // reads the value again; a script that writes value, valueAsNumber or min/max no longer needs it
        update,
        destroy,
        refresh: () => {
            const live = API.get(input);
            if (live && live !== api) return live;
            destroy();
            return PGS_range_build(input);
        },
    };
    API.set(input, api);

    return api;
}

//# INIT
function PGS_range_init(root = document) {
    if (!(root instanceof Document || root instanceof Element)) {
        throw pgs.helper.invalid("range.init", "root must be a Document or an Element");
    }

    const inputs = Array.from(root.querySelectorAll(SELECTOR));
    if (root instanceof Element && root.matches(SELECTOR)) inputs.unshift(root);

    inputs.forEach(input => {
        if (API.has(input)) return;

        PGS_range_build(input);
    });
}

pgs.helper.onDocumentReady(PGS_range_init);

//# API
function PGS_range_api(selector) {
    return API.get(selector);
}

export const PGS_range = {
    init: PGS_range_init,
    api: PGS_range_api
};
