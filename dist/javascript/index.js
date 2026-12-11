(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["mypgs"] = factory();
	else
		root["mypgs"] = factory();
})(globalThis, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./assets/javascript/_imports.js"
/*!***************************************!*\
  !*** ./assets/javascript/_imports.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _helper_init_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./helper/_init.js */ "./assets/javascript/helper/_init.js");
/* harmony import */ var _modules_core_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/core.js */ "./assets/javascript/modules/core.js");
/* harmony import */ var _modules_accordion_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/accordion.js */ "./assets/javascript/modules/accordion.js");
/* harmony import */ var _modules_alerts_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/alerts.js */ "./assets/javascript/modules/alerts.js");
/* harmony import */ var _modules_dropdown_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/dropdown.js */ "./assets/javascript/modules/dropdown.js");
/* harmony import */ var _modules_menu_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./modules/menu.js */ "./assets/javascript/modules/menu.js");
/* harmony import */ var _modules_modal_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./modules/modal.js */ "./assets/javascript/modules/modal.js");
/* harmony import */ var _modules_pageNav_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./modules/pageNav.js */ "./assets/javascript/modules/pageNav.js");
/* harmony import */ var _modules_header_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./modules/header.js */ "./assets/javascript/modules/header.js");
/* harmony import */ var _modules_navSmart_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./modules/navSmart.js */ "./assets/javascript/modules/navSmart.js");
/* harmony import */ var _modules_notification_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./modules/notification.js */ "./assets/javascript/modules/notification.js");
/* harmony import */ var _modules_toast_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./modules/toast.js */ "./assets/javascript/modules/toast.js");
/* harmony import */ var _modules_listbox_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./modules/listbox.js */ "./assets/javascript/modules/listbox.js");
/* harmony import */ var _modules_search_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./modules/search.js */ "./assets/javascript/modules/search.js");
/* harmony import */ var _modules_formControls_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./modules/formControls.js */ "./assets/javascript/modules/formControls.js");
/* harmony import */ var _modules_formAddon_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./modules/formAddon.js */ "./assets/javascript/modules/formAddon.js");
/* harmony import */ var _modules_slides_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./modules/slides.js */ "./assets/javascript/modules/slides.js");
/* harmony import */ var _modules_stepTabs_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./modules/stepTabs.js */ "./assets/javascript/modules/stepTabs.js");
/* harmony import */ var _modules_summary_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./modules/summary.js */ "./assets/javascript/modules/summary.js");
/* harmony import */ var _modules_tabs_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./modules/tabs.js */ "./assets/javascript/modules/tabs.js");
/* harmony import */ var _modules_formValidate_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./modules/formValidate.js */ "./assets/javascript/modules/formValidate.js");




// each file imports its component, which starts itself on import, and publishes it: on pgs, except
// core, which publishes two (darkmode, svg) and cannot be left out, and formValidate, which goes on
// pgs.helper. A project lists the ones it uses in mypgs.config.json: its build (mypgs/build) resolves
// the others to an empty module. The order is the order the modules are published in, which
// pgs.helper.init walks





















// init walks what is registered above
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.init = _helper_init_js__WEBPACK_IMPORTED_MODULE_1__.PGS_init;


/***/ },

/***/ "./assets/javascript/_pgs.js"
/*!***********************************!*\
  !*** ./assets/javascript/_pgs.js ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   pgs: () => (/* binding */ pgs)
/* harmony export */ });
/* harmony import */ var _helper_dom_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./helper/_dom.js */ "./assets/javascript/helper/_dom.js");
/* harmony import */ var _helper_onDocumentReady_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./helper/_onDocumentReady.js */ "./assets/javascript/helper/_onDocumentReady.js");
/* harmony import */ var _helper_text_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./helper/_text.js */ "./assets/javascript/helper/_text.js");
/* harmony import */ var _helper_throttle_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./helper/_throttle.js */ "./assets/javascript/helper/_throttle.js");
/* harmony import */ var _helper_warn_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./helper/_warn.js */ "./assets/javascript/helper/_warn.js");






// shared helpers for the "key", "key['flag' ...]" and "key[payload]" bracket syntax — used by
// the pgs attribute itself and by every pgs-data accessor below, so a fix here fixes all of them
const BracketToken = {
    // the part before an opening "[", or the whole token when there is none
    key(value) {
        return String(value).trim().match(/^[^\s[\]]+/)?.[0] || "";
    },

    // every quoted 'flag' inside a token's own ['flag' ...] bracket
    flags(token) {
        const open = token.indexOf("[");
        return open === -1 ? [] : [...token.slice(open + 1).matchAll(/'([^']+)'/g)].map(match => match[1]);
    },

    // rebuilds "key['flag' ...]", or the bare key when there is nothing to carry
    component(key, flags) {
        return flags.length ? `${key}[${[...new Set(flags)].map(flag => `'${flag}'`).join(" ")}]` : key;
    },

    // index of the "]" matching the "[" at openIndex, counting nested brackets and ignoring any "[" / "]" inside a JSON string (respects \" escapes)
    findClose(source, openIndex) {
        let depth = 0;
        let inString = false;
        let escaped = false;

        for (let i = openIndex; i < source.length; i++) {
            const char = source[i];

            if (escaped) {
                escaped = false;
                continue;
            }

            if (inString) {
                if (char === "\\") escaped = true;
                else if (char === "\"") inString = false;
                continue;
            }

            if (char === "\"") inString = true;
            else if (char === "[") depth++;
            else if (char === "]") {
                depth--;
                if (depth === 0) return i;
            }
        }

        return -1;
    },

    // splits a pgs or pgs-data value into tokens, keeping "key[...]" whole even when the payload contains its own [...] (e.g. a JSON array)
    split(source) {
        const tokens = [];
        let i = 0;

        while (i < source.length) {
            while (i < source.length && /\s/.test(source[i])) i++;
            if (i >= source.length) break;

            const start = i;
            while (i < source.length && !/\s/.test(source[i]) && source[i] !== "[") i++;

            if (i < source.length && source[i] === "[") {
                const close = this.findClose(source, i);
                i = close === -1 ? source.length : close + 1;
            }

            if (i > start) tokens.push(source.slice(start, i));
        }

        return tokens;
    },
};

// read/rebuild helper for one element's attribute, in bracket-token form: shared by the pgs
// attribute and by every pgs-data accessor, since each of them only ever reads/writes its own
// element this way — traversal code that needs an arbitrary element reads it directly instead
function createBracketAttribute(element, attribute) {
    return {
        read: () => BracketToken.split(element.getAttribute(attribute) || ""),
        // nothing is written when the value stays the same, so a call that changes nothing (removing an
        // option that is not there) fires no attribute mutation for an observer to react to
        write(values) {
            const value = values.length ? values.join(" ") : null;
            if (value === element.getAttribute(attribute)) return;
            if (value === null) element.removeAttribute(attribute);
            else element.setAttribute(attribute, value);
        },
    };
}

/**
 * @param {Element | Document} root
 */
function pgs(root) {
    const ATTR = "pgs";
    if (!root) throw (0,_helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_invalid)("pgs", "root is required");

    const canAttr = typeof root.getAttribute === "function" && typeof root.setAttribute === "function";
    const canQuery = typeof root.querySelector === "function" && typeof root.querySelectorAll === "function";

    if (!canQuery) {
        throw (0,_helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_invalid)("pgs", "root must support querySelector/querySelectorAll");
    }

    function attrOnlyForElements(methodName) {
        throw (0,_helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_invalid)("pgs", `${methodName}() is available on an Element only, not on ${root.nodeName || "a Document"}`);
    }

    function concatSelector(value, attribute = ATTR) {
        if (Array.isArray(value)) value = value.join(",");
        return String(value)
            .split(",")
            .map(v => v.trim())
            .filter(Boolean)
            .map(v => {
                const escaped = v.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
                return attribute === ATTR
                    ? `:is([pgs~="${escaped}"], [pgs*="${escaped}\\5B"])`
                    : `[${attribute}~="${escaped}"]`;
            })
            .join(",");
    }

    // one name per argument: a component, a state or an option is a single word. An array, a list in
    // one string or a bracket would be read as something else, so each one is refused with the form to
    // write instead of landing in the attribute where the CSS never matches it
    function word(scope, value, what, hint) {
        if (Array.isArray(value)) throw (0,_helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_invalid)(scope, `pass each ${what} as its own argument, not an array`);
        if (typeof value !== "string") throw (0,_helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_invalid)(scope, `${what} must be a string`);
        const name = value.trim();
        if (!name) throw (0,_helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_invalid)(scope, `${what} must not be empty`);
        if (/\s/.test(name)) throw (0,_helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_invalid)(scope, `"${name}" holds a space: pass each ${what} as its own argument`);
        if (/[[\]'"]/.test(name)) throw (0,_helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_invalid)(scope, `"${name}" holds a bracket or a quote: ${hint}`);
        return name;
    }

    //# PGS
    // components only: a component is added, removed and checked by its name, and its options go
    // through option("component")
    function createPgs() {
        const store = createBracketAttribute(root, ATTR);
        const HINT = 'a component is added alone and its options through option(): pgs(el).add("button").option("button").add("btnMini")';
        const component = (method, value) => word(method, value, "component", HINT);

        function api() {
            return api;
        }

        api.querySelector = function (value) {
            return root.querySelector(concatSelector(value));
        };

        api.querySelectorAll = function (value) {
            return root.querySelectorAll(concatSelector(value));
        };

        api.closest = function (value) {
            if (!canAttr) return attrOnlyForElements("closest");
            return root.closest(concatSelector(value));
        };

        // a component already there keeps its bracket as it is
        api.add = function (...names) {
            if (!canAttr) return attrOnlyForElements("add");
            const keys = names.map(name => component("add", name));
            const current = store.read();
            keys.forEach(key => {
                if (!current.some(token => BracketToken.key(token) === key)) current.push(key);
            });
            store.write(current);
            return api;
        };

        // the component goes with its bracket
        api.remove = function (...names) {
            if (!canAttr) return attrOnlyForElements("remove");
            const keys = names.map(name => component("remove", name));
            store.write(store.read().filter(token => !keys.includes(BracketToken.key(token))));
            return api;
        };

        api.toggle = function (name, force) {
            if (!canAttr) return attrOnlyForElements("toggle");
            const key = component("toggle", name);
            const on = force === undefined ? !api.contains(key) : !!force;
            if (on) api.add(key);
            else api.remove(key);
            return on;
        };

        // true for the component bare or with its bracket: contains("button") on button['btnMini']
        api.contains = function (name) {
            if (!canAttr) return attrOnlyForElements("contains");
            const key = component("contains", name);
            return store.read().some(token => BracketToken.key(token) === key);
        };

        Object.defineProperty(api, "value", {
            get() {
                if (!canAttr) return undefined;
                return root.getAttribute(ATTR);
            },
            // null removes the attribute, like data's value, instead of writing the string "null"
            set(v) {
                if (!canAttr) return attrOnlyForElements("value");
                if (v == null) root.removeAttribute(ATTR);
                else root.setAttribute(ATTR, v);
            }
        });

        return api;
    }

    //# STATE
    function createState(attribute) {
        if (!canAttr) return undefined;

        const HINT = "a state is a single word";
        const state = (method, value) => word(`state.${method}`, value, "state", HINT);

        const read = () => (root.getAttribute(attribute) || "").split(" ").filter(Boolean);

        // an empty list removes the attribute, so a state taken off leaves no pgs-state=""; an unchanged
        // value is not written again
        const write = vals => {
            const value = vals.length ? vals.join(" ") : null;
            if (value === root.getAttribute(attribute)) return;
            if (value === null) root.removeAttribute(attribute);
            else root.setAttribute(attribute, value);
        };

        const api = {};

        api.add = function (...values) {
            const toAdd = values.map(value => state("add", value));
            const current = read();
            for (const v of toAdd) if (!current.includes(v)) current.push(v);
            write(current);
            return api;
        };

        api.remove = function (...values) {
            const toRemove = values.map(value => state("remove", value));
            write(read().filter(v => !toRemove.includes(v)));
            return api;
        };

        api.toggle = function (value, force) {
            const v = state("toggle", value);
            const on = force === undefined ? !read().includes(v) : !!force;
            if (on) api.add(v);
            else api.remove(v);
            return on;
        };

        api.contains = function (value) {
            return read().includes(state("contains", value));
        };

        api.querySelector = function (value) {
            return root.querySelector(concatSelector(value, attribute));
        };

        api.querySelectorAll = function (value) {
            return root.querySelectorAll(concatSelector(value, attribute));
        };

        api.closest = function (value) {
            return root.closest(concatSelector(value, attribute));
        };

        Object.defineProperty(api, "value", {
            get() { return root.getAttribute(attribute); },
            // null removes the attribute, like data's value, instead of writing the string "null"
            set(v) {
                if (v == null) root.removeAttribute(attribute);
                else root.setAttribute(attribute, v);
            }
        });

        return api;
    }

    //# OPTION
    // the options of one component, always named: option("button") reads and writes only the bracket of
    // button, never pgs-data. Nothing guesses the owner of an option from its name, so btnMini goes where
    // it is told, and an element without the component gets an error instead of a stray token
    function createOption() {
        if (!canAttr) return undefined;

        const store = createBracketAttribute(root, ATTR);

        return function option(name) {
            const key = word("option", name, "component", 'name the component alone: option("button")');
            const scope = method => `option("${key}").${method}`;
            const flag = (method, value) => word(scope(method), value, "option", 'an option is a single word: option("button").add("btnMini")');
            const find = tokens => tokens.findIndex(token => BracketToken.key(token) === key);

            const api = {};

            // an option goes into the bracket of a component the element has: the component itself is
            // added by pgs(el).add(), so a misspelled name is an error and not a component nobody styles
            api.add = function (...values) {
                const flags = values.map(value => flag("add", value));
                if (!flags.length) return api;

                const current = store.read();
                const index = find(current);
                if (index === -1) {
                    throw (0,_helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_invalid)(scope("add"), `the element has no ${key}: add it first with pgs(el).add("${key}")`);
                }

                current[index] = BracketToken.component(key, [...BracketToken.flags(current[index]), ...flags]);
                store.write(current);
                return api;
            };

            // the component stays, bare when its last option goes; nothing to remove is not an error
            api.remove = function (...values) {
                const flags = values.map(value => flag("remove", value));
                const current = store.read();
                const index = find(current);
                if (index === -1) return api;

                current[index] = BracketToken.component(key, BracketToken.flags(current[index]).filter(item => !flags.includes(item)));
                store.write(current);
                return api;
            };

            api.toggle = function (value, force) {
                const item = flag("toggle", value);
                const on = force === undefined ? !api.contains(item) : !!force;
                if (on) api.add(item);
                else api.remove(item);
                return on;
            };

            api.contains = function (value) {
                const item = flag("contains", value);
                const token = store.read().find(entry => BracketToken.key(entry) === key);
                return Boolean(token) && BracketToken.flags(token).includes(item);
            };

            // the options written in the bracket now, as a copy: an empty array for a bare component or
            // an element without it (pgs(el).contains() tells the two apart)
            api.list = function () {
                const token = store.read().find(entry => BracketToken.key(entry) === key);
                return token ? BracketToken.flags(token) : [];
            };

            return api;
        };
    }

    //# DATA
    // key[payload] values only, always in this attribute; never touches the pgs bracket.
    function createData(attribute) {
        if (!canAttr) return undefined;

        const store = createBracketAttribute(root, attribute);

        function api() {
            return api;
        }

        api.getValueBrackets = function (key) {
            const safeKey = String(key).trim();
            const token = store.read().find(item => BracketToken.key(item) === safeKey);
            if (!token) return undefined;

            const openIndex = token.indexOf("[");
            const closeIndex = openIndex === -1 ? -1 : BracketToken.findClose(token, openIndex);
            if (closeIndex === -1) return undefined;

            return token.slice(openIndex + 1, closeIndex);
        };

        api.setValueBrackets = function (key, value = "") {
            const dataKey = BracketToken.key(key);
            if (!dataKey) return api;

            const entry = `${dataKey}[${String(value).trim()}]`;
            const entries = store.read().filter(item => BracketToken.key(item) !== dataKey);

            entries.push(entry);
            store.write(entries);
            return api;
        };

        // a plain passthrough on this attribute, like state's and the base pgs's own value: a
        // bracket flag is never read or written back through here, only this attribute ever is.
        Object.defineProperty(api, "value", {
            get() { return root.getAttribute(attribute); },
            set(value) {
                if (value == null) root.removeAttribute(attribute);
                else root.setAttribute(attribute, value);
            }
        });

        return api;
    }

    //# RETURN
    const api = createPgs();
    api.state = createState("pgs-state");
    api.option = createOption();
    api.data = createData("pgs-data");
    return api;
}

// every helper a module or a theme can call, as pgs.helper.<name>. It is filled here, before any
// module runs, so it is there even for the code that executes while the modules are being imported;
// init and formValidate join it in _imports.js, since they depend on the registered modules
pgs.helper = {
    roots: _helper_dom_js__WEBPACK_IMPORTED_MODULE_0__.PGS_roots,
    directChild: _helper_dom_js__WEBPACK_IMPORTED_MODULE_0__.PGS_directChild,
    directChildren: _helper_dom_js__WEBPACK_IMPORTED_MODULE_0__.PGS_directChildren,
    uniqueId: _helper_dom_js__WEBPACK_IMPORTED_MODULE_0__.PGS_uniqueId,
    dispatch: _helper_dom_js__WEBPACK_IMPORTED_MODULE_0__.PGS_dispatch,
    rafThrottle: _helper_throttle_js__WEBPACK_IMPORTED_MODULE_3__.PGS_rafThrottle,
    watchDocument: _helper_throttle_js__WEBPACK_IMPORTED_MODULE_3__.PGS_watchDocument,
    onDocumentReady: _helper_onDocumentReady_js__WEBPACK_IMPORTED_MODULE_1__.PGS_onDocumentReady,
    escapeHtml: _helper_text_js__WEBPACK_IMPORTED_MODULE_2__.PGS_escapeHtml,
    formatText: _helper_text_js__WEBPACK_IMPORTED_MODULE_2__.PGS_formatText,
    normalizeText: _helper_text_js__WEBPACK_IMPORTED_MODULE_2__.PGS_normalizeText,
    warn: _helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_warn,
    invalid: _helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_invalid,
};

pgs.registerModules = function (modules = {}) {
    Object.entries(modules).forEach(([name, module]) => {
        const key = String(name || "").trim();
        if (!key) return;

        const hasOwn = Object.prototype.hasOwnProperty.call(pgs, key);
        if (hasOwn && pgs[key] !== module) {
            throw (0,_helper_warn_js__WEBPACK_IMPORTED_MODULE_4__.PGS_invalid)("registerModules", `"${key}" is already defined on pgs`);
        }

        pgs[key] = module;
    });

    return pgs;
};

globalThis.pgs ??= pgs;

// published under the package name too, distinct from the pgs() helper above, so a separate
// webpack build can mark "mypgs" as external and resolve it to this at runtime instead of
// bundling (and re-running) a whole second copy of the library
globalThis.mypgs ??= { pgs };


/***/ },

/***/ "./assets/javascript/base/_darkmode.js"
/*!*********************************************!*\
  !*** ./assets/javascript/base/_darkmode.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_darkmode: () => (/* binding */ PGS_darkmode)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _svg_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_svg.js */ "./assets/javascript/base/_svg.js");



//= DARKMODE

const INITIALIZED_BUTTONS = new WeakSet();

//# STORED CHOICE
// "true" (dark), "false" (light) or "system" (the theme of the operating system). localStorage throws when
// the browser blocks site data, and answers null in some private windows: either way the choice lives in
// memory for the rest of the page, so the switch still works
const STORAGE_KEY = "screenIsDarkMode";
const SYSTEM = "system";
let memoryChoice = null;

function readStoredChoice() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored !== null) return stored;
    } catch (_) { }
    return memoryChoice;
}

function writeStoredChoice(choice) {
    memoryChoice = String(choice);
    try { localStorage.setItem(STORAGE_KEY, memoryChoice); } catch (_) { }
}

//# SYSTEM THEME
// the theme of the operating system, read live: a page that follows it changes with it
const SYSTEM_QUERY = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null;

// with nothing stored, a page whose html carries htmlDarkmodeFollowSystem follows the system, any other starts light
function followsSystem() {
    const stored = readStoredChoice();
    if (stored === SYSTEM) return true;
    if (stored === "true" || stored === "false") return false;
    return (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document.documentElement).contains("htmlDarkmodeFollowSystem");
}

function isDarkMode() {
    return followsSystem() ? Boolean(SYSTEM_QUERY?.matches) : readStoredChoice() === "true";
}

//# SET STATUS
function setDarkmodeStatus(toggle = false) {
    let dark = isDarkMode();

    // a click on a switch fixes the theme it leads to, which leaves the system behind
    if (toggle) {
        dark = !dark;
        writeStoredChoice(dark);
    }

    const system = followsSystem();

    // SET
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document.documentElement).state.toggle("darkmode", dark);
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document.documentElement).state.toggle("darkmodeSystem", system);
    if (document.body) (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document.body).state.toggle("darkmode", dark);
    // END SET

    // the separate buttons say which of the three is the current one
    markButtons(document, currentMode());

    // on the root element, like every pgs:* event: it bubbles up to the document, and detail.element is
    // the element it was dispatched on
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(document.documentElement, _svg_js__WEBPACK_IMPORTED_MODULE_1__.PGS_svg.eventChangeColor, { isDarkMode: dark });
}

//# THREE STATES
// a darkmodeToggle['tglFollowSystem'] has three states and goes round them: light, dark, the system, light again
function hasThreeStates(button) {
    return (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(button).option("darkmodeToggle").contains("tglFollowSystem");
}

function nextOfThree() {
    if (followsSystem()) writeStoredChoice(false);
    else writeStoredChoice(isDarkMode() ? SYSTEM : true);
    setDarkmodeStatus(false);
}

//# SEPARATE BUTTONS
// a darkmodeButtons holds one button per state, darkmodeButtons-light, darkmodeButtons-dark and
// darkmodeButtons-system: a click picks that state, and the one of the current state is marked pressed
const BUTTON_MODES = { "darkmodeButtons-light": "false", "darkmodeButtons-dark": "true", "darkmodeButtons-system": SYSTEM };

function currentMode() {
    if (followsSystem()) return SYSTEM;
    return isDarkMode() ? "true" : "false";
}

function modeOf(button) {
    return Object.entries(BUTTON_MODES).find(([token]) => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(button).contains(token))?.[1];
}

function markButtons(root, mode) {
    ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).querySelectorAll(Object.keys(BUTTON_MODES)).forEach(button => {
        const pressed = modeOf(button) === mode;
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(button).state.toggle("active", pressed);
        button.setAttribute("aria-pressed", String(pressed));
    });
}

function pickMode(mode) {
    writeStoredChoice(mode);
    setDarkmodeStatus(false);
}

// the system changed its theme: only a page that follows it changes too
SYSTEM_QUERY?.addEventListener?.("change", () => {
    if (followsSystem()) setDarkmodeStatus(false);
});

//# INIT
// applies the stored theme to the root as soon as the bundle is parsed in the head, so a
// reload never paints the wrong one first
if (typeof document !== "undefined") setDarkmodeStatus();

// binds the switches in root that are not bound yet. Switches already bound are left untouched, so
// pgs.helper.init(el) on a page that is already running changes nothing else: it does not re-apply the
// theme or fire the color event again. The icon of a switch is not drawn here: the author writes a
// darkmodeToggle-light and a darkmodeToggle-dark in it (and a darkmodeToggle-system in one with three states),
// and the stylesheet shows the one of the current state
function PGS_darkmode_init(root = document) {
    const buttons = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "darkmodeToggle", "darkmode.init").filter(button => !INITIALIZED_BUTTONS.has(button));

    buttons.forEach(button => {
        INITIALIZED_BUTTONS.add(button);

        button.addEventListener("click", () => hasThreeStates(button) ? nextOfThree() : setDarkmodeStatus(true));
    });

    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "darkmodeButtons", "darkmode.init").forEach(group => {
        const buttons = Array.from((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(group).querySelectorAll(Object.keys(BUTTON_MODES))).filter(button => !INITIALIZED_BUTTONS.has(button));

        buttons.forEach(button => {
            INITIALIZED_BUTTONS.add(button);
            button.addEventListener("click", () => pickMode(modeOf(button)));
        });

        markButtons(group, currentMode());
    });
}

// the first pass once the page is ready: the body exists now, so it takes the theme too
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(() => {
    setDarkmodeStatus(false);
    PGS_darkmode_init();
});

const PGS_darkmode = {
    init: PGS_darkmode_init
};


/***/ },

/***/ "./assets/javascript/base/_svg.js"
/*!****************************************!*\
  !*** ./assets/javascript/base/_svg.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_svg: () => (/* binding */ PGS_svg)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


//= SVG & LOTTIE COLORS

const SVG_OBJECT = 'object[type="image/svg+xml"]';

// the <object> elements that hold an svg: the root itself when it is one, then everything under it
function svgObjects(root = document) {
    const objects = Array.from(root.querySelectorAll(SVG_OBJECT));
    if (root instanceof Element && root.matches(SVG_OBJECT)) objects.unshift(root);
    return objects;
}

const svgColors = {
    eventChangeColor: "pgs:svg:changeColor",
    watchedObjects: new WeakSet(),
    watchedLotties: new WeakSet(),

    _normalizeColor: (color = "") => {
        return color.replace(/\s/g, "").toLowerCase();
    },

    _getCurrentDarkmode: () => {
        return (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document.documentElement).state.contains("darkmode");
    },

    // the "old & new" pairs an author declares as --svg-color-0 … --svg-color-19
    searchColor() {
        const ROOT = getComputedStyle(document.documentElement);
        const colors = [];

        for (let I = 0; I < 20; I++) {
            const color = ROOT.getPropertyValue("--svg-color-" + I).toLowerCase().split("&").map(value => value.trim());
            if (color[0] && color[1]) colors.push([color[0], color[1]]);
        }

        return colors;
    },

    _changeColor(svgDoc, isDarkMode, colors) {
        if (!svgDoc) return;

        svgDoc.querySelectorAll("[fill], [stroke]").forEach(fillStroke => {
            for (const color of colors) {
                const OLD = svgColors._normalizeColor(color[0]);
                const NEW = svgColors._normalizeColor(color[1]);

                ["fill", "stroke"].forEach(attr => {
                    const current = svgColors._normalizeColor(fillStroke.getAttribute(attr) || "");
                    if (!current) return;

                    fillStroke.style.transition = "fill 0.5s ease, stroke 0.5s ease";

                    if (isDarkMode && current === OLD) fillStroke.setAttribute(attr, NEW);
                    if (!isDarkMode && current === NEW) fillStroke.setAttribute(attr, OLD);
                });
            }
        });
    },

    _getLottieSvg(lottiePlayer) {
        return lottiePlayer.shadowRoot?.querySelector("svg") || null;
    },

    init() {
        if (typeof document === "undefined") return;

        document.addEventListener(svgColors.eventChangeColor, event => {
            svgColors.applyColorsSVG(event.detail?.isDarkMode ?? svgColors._getCurrentDarkmode());
            svgColors.applyColorsLottie(event.detail?.isDarkMode ?? svgColors._getCurrentDarkmode());
        });

        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_svg_init);
    },

    applyColorsSVG(isDarkMode = svgColors._getCurrentDarkmode()) {
        if (!(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document).querySelector("svgChangeColor")) return;

        const colors = svgColors.searchColor();

        svgObjects().forEach(obj => {
            if (!svgColors.watchedObjects.has(obj)) {
                obj.addEventListener("load", () => svgColors._changeColor(obj.contentDocument, svgColors._getCurrentDarkmode(), svgColors.searchColor()));
                svgColors.watchedObjects.add(obj);
            }

            if (obj.contentDocument) svgColors._changeColor(obj.contentDocument, isDarkMode, colors);
        });
    },

    applyColorsLottie(isDarkMode = svgColors._getCurrentDarkmode()) {
        // svgChangeColor gates both passes: Lottie recolors from the same --svg-color-N pairs,
        // so there is no separate lottieChangeColor to opt into any more
        if (!(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document).querySelector("svgChangeColor")) return;

        const colors = svgColors.searchColor();

        document.querySelectorAll("lottie-player").forEach(lottiePlayer => {
            if (!svgColors.watchedLotties.has(lottiePlayer)) {
                lottiePlayer.addEventListener("load", () => svgColors._changeColor(svgColors._getLottieSvg(lottiePlayer), svgColors._getCurrentDarkmode(), svgColors.searchColor()));
                svgColors.watchedLotties.add(lottiePlayer);
            }

            if (lottiePlayer.shadowRoot) svgColors._changeColor(svgColors._getLottieSvg(lottiePlayer), isDarkMode, colors);
        });
    },
};

//# ASPECT RATIO
// an <object> that holds an svg keeps the ratio its object-fit asks for: "cover" slices the
// drawing, anything else fits it whole. The ratio is applied on every load of the object, so
// swapping its data keeps working, and again whenever the object is resized
const ASPECT_OBSERVERS = new WeakMap();
const ASPECT_WATCHED = new WeakSet();

function applyAspectRatio(obj) {
    const svg = obj.contentDocument?.querySelector("svg");
    if (!svg) return;

    svg.setAttribute("preserveAspectRatio", getComputedStyle(obj).objectFit === "cover" ? "xMidYMid slice" : "xMidYMid meet");
}

function syncAspectRatio(obj) {
    ASPECT_OBSERVERS.get(obj)?.disconnect();
    ASPECT_OBSERVERS.delete(obj);

    if (!obj.contentDocument?.querySelector("svg")) return;

    applyAspectRatio(obj);

    const observer = new ResizeObserver(_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.rafThrottle(() => applyAspectRatio(obj)));
    observer.observe(obj);
    ASPECT_OBSERVERS.set(obj, observer);
}

function initAspectRatio(root) {
    svgObjects(root).forEach(obj => {
        if (!ASPECT_WATCHED.has(obj)) {
            ASPECT_WATCHED.add(obj);
            obj.addEventListener("load", () => syncAspectRatio(obj));
        }

        syncAspectRatio(obj);
    });
}

//# INIT
function PGS_svg_init(root = document) {
    if (!(root instanceof Document || root instanceof Element)) {
        throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("svg.init", "root must be a Document or an Element");
    }

    initAspectRatio(root);
    svgColors.applyColorsSVG();
    svgColors.applyColorsLottie();

    // read by SCSS (body without the state objectLoaded) to hold back <object>s until the first pass is done
    if (document.body) (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document.body).state.add("objectLoaded");
}

svgColors.init();

const PGS_svg = {
    init: PGS_svg_init,
    eventChangeColor: svgColors.eventChangeColor,
    applyColorsSVG: isDarkMode => svgColors.applyColorsSVG(isDarkMode),
    applyColorsLottie: isDarkMode => svgColors.applyColorsLottie(isDarkMode),
};


/***/ },

/***/ "./assets/javascript/components/_accordion.js"
/*!****************************************************!*\
  !*** ./assets/javascript/components/_accordion.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_accordion: () => (/* binding */ PGS_accordion)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


//# ACCORDION
const API = new WeakMap();

// the buttons whose aria-label the module composed itself: an aria-label on a button that is not in
// here is the author's own and is never overwritten. It has to be remembered outside the DOM, or a
// refresh would take the label the module wrote for the author's
const COMPOSED_LABELS = new WeakSet();

// how long the open/close transition runs, read from the same --accordion-timing the CSS uses
function accordionTiming(accordion) {
    const raw = window.getComputedStyle(accordion).getPropertyValue("--accordion-timing").trim();
    const value = parseFloat(raw);
    if (!Number.isFinite(value)) return 300;
    return raw.endsWith("ms") ? value : value * 1000;
}

// keeps an element where it is on screen while the layout above it moves: closing a tall sibling
// pulls everything below it up, so the panel the reader just clicked would slide away under the
// pointer and leave them far down the page. Follows it for as long as the transition runs.
// behavior "instant", so a page with scroll-behavior: smooth does not turn each correction into
// an animation of its own. Returns the function that stops the loop: the accordion keeps the
// latest one, so a second click cancels the first loop instead of running beside it, and
// destroy() stops it too
//## SCROLLER
// what to scroll to hold the element: the nearest ancestor that scrolls on its own (the scrolling body
// of a modal, a panel with overflow), else the window. Inside something fixed (a modal, a drawer, a
// banner pinned to the screen) with nothing scrolling in between there is nothing to scroll: the page
// underneath does not carry it, and moving it would only shift the page behind the dialog
function scrollerOf(element) {
    for (let node = element.parentElement; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
        const style = window.getComputedStyle(node);
        if (/(auto|scroll|overlay)/.test(style.overflowY)) return node;
        if (style.position === "fixed") return null;
    }
    return window;
}

function keepInPlace(element, duration) {
    const scroller = scrollerOf(element);
    if (!scroller) return () => {};

    const startTop = element.getBoundingClientRect().top;
    const end = performance.now() + duration + 50;
    let frame = 0;

    function step(now) {
        const delta = element.getBoundingClientRect().top - startTop;
        if (Math.abs(delta) >= 1) scroller.scrollBy({ top: delta, behavior: "instant" });
        frame = now < end ? requestAnimationFrame(step) : 0;
    }

    frame = requestAnimationFrame(step);

    return () => {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
    };
}

//## Accessibility (writes the open/closed state)
// the composed label says what the click does, and is only written when the author has
// not named the control themselves: a hand-written aria-label is the page's own wording
// and survives every toggle
function accordionAccessibility(isOpen, button, content) {
    if (!button.hasAttribute("aria-label") || COMPOSED_LABELS.has(button)) {
        const text = (button.textContent || "").trim().replace(/\s+/g, " ");
        button.setAttribute("aria-label", `${isOpen ? "Close" : "Open"} ${text || "section"}`);
        COMPOSED_LABELS.add(button);
    }
    button.setAttribute("aria-expanded", String(isOpen));
    content.hidden = !isOpen;
}

function initializeAccordion(accordion) {
    if (API.has(accordion)) return;

    const BUTTON = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(accordion, "accordion-button");
    const CONTENT = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(accordion, "accordion-content");
    if (!BUTTON || !CONTENT) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("accordion.init", "an accordion needs a direct accordion-button and a direct accordion-content child, skipped", accordion);
        return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    let scrollTimer = 0;
    let stopKeepingInPlace = () => {};

    // initial state: accAutoOpen is the authored form, because pgs-state belongs to
    // the runtime; a pgs-state="open" already written by hand is honored all the same
    const isOpenInit = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(accordion).option("accordion").contains("accAutoOpen") || (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(accordion).state.contains("open");

    // an accordion closes the others only inside a group, and the group is the nearest
    // accordionContainer above it: on its own an accordion answers for itself alone, so a
    // single panel dropped anywhere on the page no longer collapses somebody else's
    const CONTAINER = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(accordion).closest("accordionContainer");
    const isMultiOpen = !CONTAINER || (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(CONTAINER).option("accordionContainer").contains("accMultiOpen");

    // accessibility, written once, with ids of its own for aria-controls / aria-labelledby
    // a native <button> is already a focusable button: only another element needs the role and the tab stop
    if (BUTTON.localName !== "button") {
        BUTTON.setAttribute("role", "button");
        BUTTON.setAttribute("tabindex", "0");
    }
    if (!BUTTON.id) BUTTON.id = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("acc-btn");
    if (!CONTENT.id) CONTENT.id = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("acc-panel");

    BUTTON.setAttribute("aria-controls", CONTENT.id);
    CONTENT.setAttribute("role", "region");
    CONTENT.setAttribute("aria-labelledby", BUTTON.id);

    //## Close the others of the group
    // only the accordions of this same group: an accordionContainer nested in another one
    // keeps its own panels to itself, which is why the nearest container is compared rather
    // than trusting the descendant search. accAutoOpen is left alone on purpose — it
    // is the authored "this one stays open", so a sibling opening does not take it down,
    // and only until the reader works that panel themselves, which drops the token
    function closeOtherAccordion() {
        for (const otherLi of (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(CONTAINER).querySelectorAll("accordion")) {
            if (otherLi === accordion) continue;
            if ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(otherLi).closest("accordionContainer") !== CONTAINER) continue;
            if ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(otherLi).option("accordion").contains("accAutoOpen")) continue;

            const otherBtn = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(otherLi, "accordion-button");
            const otherContent = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(otherLi, "accordion-content");
            if (!otherBtn || !otherContent) continue;

            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(otherLi).state.remove("open");
            accordionAccessibility(false, otherBtn, otherContent);
        }
    }

    //## FN ACCORDION
    function accordionFunction() {
        const isOpen = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(accordion).state.contains("open");
        const nowOpen = !isOpen;
        const timing = accordionTiming(accordion);

        // measured before anything changes: this button's position is the one to hold
        stopKeepingInPlace();
        stopKeepingInPlace = keepInPlace(BUTTON, timing);

        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(accordion).state.toggle("open", nowOpen);
        accordionAccessibility(nowOpen, BUTTON, CONTENT);

        // the moment the reader works this panel, accAutoOpen stops being the authored
        // "this one stays open": from here on it is an ordinary panel of the group, so a
        // sibling opening can close it. On an accordion without it nothing is written
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(accordion).option("accordion").remove("accAutoOpen");
        if (!isMultiOpen) closeOtherAccordion();

        // once the layout has settled, only scroll if the button ended up out of view (an
        // open() called from code, say): the reader's own click is already held in place. Not inside
        // something fixed, where it would only move the page behind it (see scrollerOf)
        window.clearTimeout(scrollTimer);
        if (nowOpen && scrollerOf(BUTTON)) scrollTimer = window.setTimeout(() => {
            const rect = BUTTON.getBoundingClientRect();
            if (rect.top < 0 || rect.bottom > window.innerHeight) BUTTON.scrollIntoView({ block: "nearest", inline: "nearest" });
        }, timing + 60);
    }

    function open() {
        if (!(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(accordion).state.contains("open")) accordionFunction();
    }

    function close() {
        if ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(accordion).state.contains("open")) accordionFunction();
    }

    // writes that initial state, rather than only reading it: with accAutoOpen the
    // pgs-state is not there yet, and it is what the CSS reads to turn the arrow
    ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(accordion).state.toggle("open", isOpenInit);
    accordionAccessibility(isOpenInit, BUTTON, CONTENT);

    //## Events
    BUTTON.addEventListener("click", accordionFunction, { signal });

    //## Keyboard: Enter / Space
    BUTTON.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            accordionFunction();
        }
    }, { signal });

    function destroy() {
        // a stale instance (already replaced by a refresh) must not tear down the live one
        if (API.get(accordion) !== api) return;

        controller.abort();
        window.clearTimeout(scrollTimer);
        stopKeepingInPlace();
        API.delete(accordion);
    }

    const api = {
        element: accordion,
        button: BUTTON,
        content: CONTENT,
        open,
        close,
        toggle: accordionFunction,
        destroy,
        refresh: () => {
            const live = API.get(accordion);
            if (live && live !== api) return live;
            destroy();
            initializeAccordion(accordion);
            return API.get(accordion);
        },
        isOpen: () => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(accordion).state.contains("open"),
    };
    API.set(accordion, api);
}

function PGS_accordion_init(root = document) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "accordion").forEach(accordion => initializeAccordion(accordion));
}

//# INIT
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_accordion_init);

//# API
function PGS_accordion_api(selector) {
    return API.get(selector);
}

const PGS_accordion = {
    init: PGS_accordion_init,
    api: PGS_accordion_api
};


/***/ },

/***/ "./assets/javascript/components/_alerts.js"
/*!*************************************************!*\
  !*** ./assets/javascript/components/_alerts.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_alert: () => (/* binding */ PGS_alert),
/* harmony export */   fn_alert: () => (/* binding */ fn_alert)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


//# PGS_alert
// the shared engine behind Alerts, Notification and Toast: builds the card (icon, title,
// description), and optionally a dismiss button, a row of action buttons, and an auto-dismiss
// timeout — all off by default, since a bare alert is a static message. Notification turns on
// dismissible + buttons and appends every card into its own managed panel; Toast turns on
// dismissible + buttons + timeout and replaces its own single floating card. Either way, the
// card itself, its close animation and its pgs:alert:* events live here, once.
const fn_alert = {
    _defaults: {
        description: "",
        closeTitle: "Close",
        // markup of the dismiss button, trusted like icon: what it draws is the author's, from any icon set
        dismissIcon: "<i pgs=\"icon['icon-close']\"></i>",
        dismissible: false,
        timeout: undefined,
        buttons: [],
        button: {
            id: undefined,
            title: "",
            link: null,
            close: true,
            optionButton: null
        },
        // the type names are the values of the JSON "type" field and the name of each method; flag
        // is what the card carries in its bracket for that severity (see _alerts.scss)
        type: {
            // the plain one: no severity color, no glyph and no title of its own, so it stays on the box surface
            neutral: {
                flag: "alertNeutral",
                title: "",
                icon: ""
            },
            error: {
                flag: "alertError",
                title: "Error",
                icon: "<i pgs=\"icon['icon-circleXmark']\"></i>"
            },
            success: {
                flag: "alertSuccess",
                title: "Success",
                icon: "<i pgs=\"icon['icon-circleCheck']\"></i>"
            },
            info: {
                flag: "alertInfo",
                title: "Information",
                icon: "<i pgs=\"icon['icon-circleInfo']\"></i>"
            },
            warning: {
                flag: "alertWarning",
                title: "Warning",
                icon: "<i pgs=\"icon['icon-triangleExclamation']\"></i>"
            }
        }
    },

    _getContainer(root = document, configuredContainer, scope = "alert.show") {
        if (!(root instanceof Document) && !(root instanceof Element)) {
            throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid(scope, "root must be a Document or an Element");
        }

        let container = configuredContainer;
        if (typeof container === "string") container = root.querySelector(container);
        if (!container) container = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).querySelector("alertContainer");

        if (container && (!(container instanceof Element) || container === root || !root.contains(container))) {
            throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid(scope, "container must be an element contained in root");
        }

        if (!container) {
            container = document.createElement("div");
            const parent = root instanceof Document ? root.body : root;
            const submit = parent.querySelector('[type="submit"]');

            if (submit) submit.insertAdjacentElement("beforebegin", container);
            else parent.prepend(container);
        }

        ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(container).add("alertContainer");
        return container;
    },

    // built to match the shared alert card's own content shape (see _alerts.scss): a title in
    // alert-content-title, a description in its own paragraph, either one optional
    _getContent(title, description) {
        const safeDescription = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.formatText(description);
        const safeTitle = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.formatText(title);
        const titleHtml = safeTitle ? `<strong pgs="_alert-content-title">${safeTitle}</strong>` : "";
        const descriptionHtml = safeDescription ? `<p>${safeDescription}</p>` : "";

        return `${titleHtml}${descriptionHtml}`;
    },

    // a button's link goes straight into href, so only a relative address, http(s):, mailto: and
    // tel: are accepted; any other scheme (javascript:, data:, ...) is reported and the button is
    // built as a plain button with no link. The characters a browser ignores inside a URL are
    // dropped before the scheme is read, so "java\tscript:" cannot slip through as a relative one
    _safeLink(link, scope) {
        if (link === null || link === undefined || link === "") return null;

        const text = String(link);
        const scheme = text.replace(/[\u0000-\u0020]/g, "").match(/^([a-z][a-z0-9+.-]*):/i)?.[1];
        if (scheme && !["http", "https", "mailto", "tel"].includes(scheme.toLowerCase())) {
            _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn(scope, `a button link can be relative, http(s):, mailto: or tel:, not ${scheme}:, so the link was ignored`, text);
            return null;
        }

        return text;
    },

    _getType(type) {
        const name = String(type || "info").trim();
        return name in this._defaults.type ? name : "info";
    },

    // what a host component (Notification, Toast) hands over: a title string, or an options
    // object. null is not a value here, it is "leave it to the type" (icon: null keeps the icon
    // of the type), so it is dropped together with undefined
    _toOptions(options, scope = "alert.show") {
        if (typeof options === "string") options = { title: options };

        if (!options || typeof options !== "object" || Array.isArray(options)) {
            throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid(scope, "options must be an object or a string");
        }

        return Object.fromEntries(
            Object.entries(options).filter(([, value]) => value !== undefined && value !== null)
        );
    },

    // reads the pgs-data of one host element — notificationLoad carries pgs-data="notification[...]",
    // so name is "notification" — as a list of comma-separated JSON objects
    _getData(root, name) {
        const rawData = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).data.getValueBrackets(name) || "{}";
        let items;

        try {
            items = JSON.parse(`[${rawData}]`);
        } catch (error) {
            _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn(`${name}.init`, "invalid JSON in pgs-data", error);
            return [];
        }

        if (items.some(item => !item || typeof item !== "object" || Array.isArray(item))) {
            _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn(`${name}.init`, "every entry of pgs-data must be a JSON object", root);
            return [];
        }

        return items;
    },

    // the same data, already in the shape create() takes: the fields every host shares. An entry
    // with neither title nor description is skipped: there would be nothing to show
    fromData(root, name) {
        return this._getData(root, name).flatMap(raw => {
            const title = String(raw.title || "").trim();
            const description = String(raw.description ?? "").trim();
            if (!title && !description) return [];

            const duration = Number.parseInt(raw.timeout, 10);

            return [{
                type: this._getType(raw.type),
                raw,
                options: {
                    // left out, not empty: an empty title would replace the title of the type
                    title: title || undefined,
                    description,
                    icon: raw.icon || undefined,
                    dismissIcon: raw.dismissIcon || undefined,
                    id: raw.id || undefined,
                    closeTitle: String(raw.closeTitle || "").trim() || undefined,
                    buttons: Array.isArray(raw.buttons) ? raw.buttons : undefined,
                    timeout: Number.isNaN(duration) ? undefined : duration,
                    // read by the hosts that place their alert (Toast); the others never look at it
                    position: raw.position || undefined
                }
            }];
        });
    },

    // builds the card and wires its own behavior (dismiss, buttons, timeout); does not attach it
    // anywhere. The returned element carries a .pgsAlertClose() so a host container (e.g.
    // notification's deleteAll) can trigger the same close animation and event from the outside
    create(type, options = {}) {
        const typeDefaults = this._defaults.type[type] || this._defaults.type.info;
        const definedOptions = Object.fromEntries(
            Object.entries(options).filter(([, value]) => value !== undefined && value !== null)
        );
        const config = {
            description: this._defaults.description,
            closeTitle: this._defaults.closeTitle,
            dismissIcon: this._defaults.dismissIcon,
            dismissible: this._defaults.dismissible,
            timeout: this._defaults.timeout,
            buttons: this._defaults.buttons,
            // a hand-written alert keeps the bare name even when the JS API builds it (see
            // alerts.html); notification/toast are never hand-authored this way, so they pass
            // "_alert" instead — every child token below always gets the underscore regardless
            component: "alert",
            ...typeDefaults,
            ...definedOptions
        };

        const id = config.id ?? _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("alert");
        const alert = document.createElement("div");
        // the severity is a flag in the component's own bracket, like any other option, not a pgs-state
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(alert).add(config.component).option(config.component).add(typeDefaults.flag);
        // error and warning are both urgent enough to interrupt a screen reader; the others only
        // announce once idle
        alert.setAttribute("role", type === "error" || type === "warning" ? "alert" : "status");

        // config.icon and config.dismissIcon are trusted markup, written into the card as given and not sanitized: they come
        // from the code that builds the alert (or from a notificationLoad / toastLoad the page's
        // own author wrote), never from text a visitor typed. title and description, which can be,
        // go through formatText and are escaped
        const iconHtml = config.icon ? `<div pgs="_alert-icon" aria-hidden="true">${config.icon}</div>` : "";
        const dismissHtml = config.dismissible ? `<button type="button" pgs="button['btnIconOnly' 'btnMini'] _alert-dismiss">${config.dismissIcon}</button>` : "";

        // generated from scratch, so every child token here gets the underscore; the same
        // markup written by hand in the page instead keeps the bare names (see alerts.html)
        alert.innerHTML = `
            ${iconHtml}
            <div pgs="_alert-content">${this._getContent(config.title, config.description)}</div>
            ${dismissHtml}
            <div pgs="_alert-buttons"></div>
        `;

        const buttonsRow = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(alert).querySelector("_alert-buttons");
        const btnDismiss = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(alert).querySelector("_alert-dismiss");

        // every listener of this card goes with it once it is gone
        const controller = new AbortController();
        const { signal } = controller;
        let timeoutTimer = 0;
        let finishTimer = 0;
        let closed = false;

        // the card leaves: the event goes out while it is still in the document, so it reaches
        // every listener above it, and only then is it removed
        const finish = () => {
            clearTimeout(finishTimer);
            finishTimer = 0;
            _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(alert, "pgs:alert:close", { id, type, title: config.title, description: config.description });
            alert.remove();
            controller.abort();
        };

        // closing twice (a dismiss while the timeout is still counting, or the timeout after a
        // button) changes nothing: the event is dispatched once. { immediate: true } skips the
        // fade and finishes now, for a host that is about to take the card out of the page itself
        // (a toast replacing another one), even when the fade is already running
        const close = ({ immediate = false } = {}) => {
            if (closed) {
                if (immediate && finishTimer) finish();
                return;
            }
            closed = true;
            clearTimeout(timeoutTimer);

            if (immediate) {
                finish();
                return;
            }

            alert.style.opacity = "0";
            finishTimer = setTimeout(finish, 300);
        };

        alert.pgsAlertClose = close;

        if (btnDismiss) {
            // the dismiss button draws a cross, so closeTitle is its accessible name and nothing else
            btnDismiss.setAttribute("aria-label", config.closeTitle);
            btnDismiss.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                close();
            }, { signal });
        }

        (config.buttons || []).forEach((button, index) => {
            const { id: buttonId = `${id}-button-${index + 1}`, title, link: rawLink, close: closeAfterClick, optionButton } =
                { ...this._defaults.button, ...button };

            const link = this._safeLink(rawLink, `alert.${type}`);
            const buttonElement = document.createElement(link ? "a" : "button");
            buttonElement.textContent = title;
            if (link) buttonElement.href = link;
            else buttonElement.type = "button";

            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(buttonElement).add("button").option("button").add("btnTransparent", "btnMini");
            if (optionButton) (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(buttonElement).option("button").add(optionButton);

            buttonElement.addEventListener("click", (e) => {
                const event = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(buttonElement, "pgs:alert:buttonClick", {
                    id, buttonId, type, title: config.title, description: config.description, link
                }, { cancelable: true });

                if (link && event.defaultPrevented) e.preventDefault();
                if (closeAfterClick !== false) close();
            }, { signal });

            buttonsRow.appendChild(buttonElement);
        });

        // the row carries a padding and a tinted strip of its own, so an empty one is not
        // invisible: it has to be taken out of the layout. The default is [], never a falsy value
        if (!config.buttons?.length) (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(buttonsRow).add("hidden");

        // the countdown bar is dormant by default (see _alerts.scss); setting its own duration is
        // what switches it on, wherever a timeout is actually used — not just inside Toast
        if (config.timeout > 0) {
            alert.style.setProperty("--_alert-timeout", config.timeout + "ms");
            timeoutTimer = setTimeout(() => close(), config.timeout);
        }

        return alert;
    },

    // puts the card in a host container in place of what it holds. A card that was there is closed
    // first and at once, while it is still attached: its close event reaches the listeners above it,
    // and its timer stops, instead of firing later on a node that is already out of the document
    replace(container, card) {
        Array.from(container.children).forEach(old => old.pgsAlertClose?.({ immediate: true }));
        container.replaceChildren(card);
    },

    show(type, options = {}) {
        const scope = `alert.${type}`;
        const { root, container, ...contentOptions } = this._toOptions(options, scope);
        // the placement is checked before the card is built, so a wrong root leaves nothing behind
        const target = root !== undefined || container !== undefined ? this._getContainer(root, container, scope) : null;
        const alert = this.create(type, contentOptions);

        if (target) this.replace(target, alert);
        return alert;
    }
};



const PGS_alert = {
    error: (options = {}) => fn_alert.show("error", options),
    success: (options = {}) => fn_alert.show("success", options),
    info: (options = {}) => fn_alert.show("info", options),
    warning: (options = {}) => fn_alert.show("warning", options),
    neutral: (options = {}) => fn_alert.show("neutral", options)
};


/***/ },

/***/ "./assets/javascript/components/_dropdown.js"
/*!***************************************************!*\
  !*** ./assets/javascript/components/_dropdown.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_dropdown: () => (/* binding */ PGS_dropdown)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


//# DROPDOWN
const API = new WeakMap();
const OPEN_DROPDOWNS = new Set();
const VIEWPORT_GAP = 8;
const SIDE_STATES = { top: "sideTop", right: "sideRight", bottom: "sideBottom", left: "sideLeft" };

function isDropdownContent(element) {
    return element instanceof Element && (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(element).contains("dropdown-content");
}

function getDropdownTrigger(dropdown, content) {
    const children = Array.from(dropdown.children).filter(child => child !== content);
    const dropdownButton = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(dropdown, "dropdown-button");

    return dropdownButton || children.find(child => !isDropdownContent(child)) || dropdown;
}

// only a direct child: the stylesheet hides and shows the content with a child combinator
// (_dropdown.scss), so a nested one would open in the script but never in the page
function getDropdownContent(dropdown) {
    return _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(dropdown, "dropdown-content");
}

function getPosition(dropdown) {
    const optionValue = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dropdown).data.getValueBrackets("dropdownPosition");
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
    const parent = dropdown.parentElement && (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dropdown.parentElement).closest("dropdown");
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
    const fit = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dropdown).option("dropdown").contains("drpFit");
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
    const parentContent = dropdown.parentElement && (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dropdown.parentElement).closest("dropdown-content");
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
    const wasInPlace = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(content).state.contains("inPlace");
    if (wasInPlace) (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(content).state.remove("inPlace");

    let placement;
    if ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dropdown).option("dropdown").contains("drpCascade")) {
        placement = placeBeside(dropdown, content);

        // no room on either side: the panel opens in place, under its trigger, and the panel around it grows
        if (!placement) {
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(content).state.remove(...Object.values(SIDE_STATES), "capped");
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(content).state.add("inPlace");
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
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(content).state.toggle("capped", capped);

    const triggerRect = trigger.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const maxLeft = Math.max(VIEWPORT_GAP, viewportWidth - contentRect.width - VIEWPORT_GAP);
    left = clamp(left, VIEWPORT_GAP, maxLeft);

    // exposes the resolved side, as a pgs-state token on the content, so the arrow (or a
    // component built on dropdown) can point at the trigger purely in CSS, without recomputing
    // the layout itself
    const sideState = SIDE_STATES[side];
    if (!(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(content).state.contains(sideState)) {
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(content).state.remove(...Object.values(SIDE_STATES));
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(content).state.add(sideState);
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
const updateOpenDropdowns = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.rafThrottle(() => {
    pruneOpenDropdowns();
    OPEN_DROPDOWNS.forEach(updatePosition);
});

function closeDropdown(dropdown) {
    const data = API.get(dropdown);
    if (!data || !data.isOpen()) return;

    Array.from(OPEN_DROPDOWNS)
        .filter(item => item !== dropdown && dropdown.contains(item))
        .forEach(closeDropdown);

    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dropdown).state.remove("open");
    data.trigger.setAttribute("aria-expanded", "false");
    OPEN_DROPDOWNS.delete(dropdown);

    // a cascade that was open in place leaves the panel around it shorter
    if ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(data.content).state.contains("inPlace")) {
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(data.content).state.remove("inPlace");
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

    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dropdown).state.add("open");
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
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("dropdown.init", "a dropdown needs a dropdown-content as a direct child, skipped", DROPDOWN);
        return;
    }

    const TRIGGER = getDropdownTrigger(DROPDOWN, CONTENT);
    const controller = new AbortController();
    const { signal } = controller;
    let hoverCloseTimeout = 0;

    if (!TRIGGER.id) TRIGGER.id = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("dropdown-btn");
    if (!CONTENT.id) CONTENT.id = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("dropdown-panel");

    if (TRIGGER.matches("button") && !TRIGGER.hasAttribute("type")) {
        TRIGGER.setAttribute("type", "button");
    }

    TRIGGER.setAttribute("aria-haspopup", "true");
    TRIGGER.setAttribute("aria-controls", CONTENT.id);
    TRIGGER.setAttribute("aria-expanded", String((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DROPDOWN).state.contains("open")));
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
        isOpen: () => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DROPDOWN).state.contains("open")
    };

    const HOVER = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DROPDOWN).option("dropdown").contains("drpHover");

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
        const HOVER_AREA = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DROPDOWN).option("dropdown").contains("drpCascade") ? DROPDOWN : TRIGGER;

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
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "dropdown").forEach(dropdown => initializeDropdown(dropdown));
}

//# INIT
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_dropdown_init);

//# API
function PGS_dropdown_api(selector) {
    return API.get(selector);
}

const PGS_dropdown = {
    init: PGS_dropdown_init,
    api: PGS_dropdown_api
};


/***/ },

/***/ "./assets/javascript/components/_listbox.js"
/*!**************************************************!*\
  !*** ./assets/javascript/components/_listbox.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_listbox: () => (/* binding */ PGS_listbox)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


const API = new WeakMap();

// how many options PageUp and PageDown skip
const PAGE_STEP = 10;

//# LISTBOX
// the behavior every list of options opened by a field has in common, the way listbox already is the look
// they have in common: search and selectBox attach one to their list, and so can a component of a project.
// It opens and closes the list, places it (below the field, or above it when there is no room below), keeps
// the active option (the one the keys are on) and scrolls the list to it, moves it with the keys, chooses
// an option on a click and closes the list when the pointer or the focus leaves the owner. What is chosen,
// and what a choice does, stays with the component, through its callbacks
//
// list is the listbox-list (role listbox), the element of the options; the box around it is the listbox
// pgs.listbox.attach(list, {
//     owner,        // the element that takes the states open and openUp, the one a click outside of closes the
//                   // list (default: the parent of the box)
//     controls,     // the controls the keys work on (aria-expanded, aria-activedescendant): an element or an array
//     floating,     // the element that opens: the box, the listbox the list lies in (default: the listbox
//                   // that holds the list, or the list when there is none)
//     isNavigable,  // (option) => bool: the options the keys and the pointer can reach (default: not hidden,
//                   // not aria-disabled)
//     onActive,     // (option) => void: an option became active, before the list scrolls to it
//     onChoose,     // (option, event) => void: an option was chosen (a click, Enter)
//     onOpen,       // () => void: the list opened
//     onClose,      // () => void: the list closed, for any reason
//     onDismiss,    // (reason) => void: the reader closed it: "escape", "outside" (a pointer down outside the
//                   // owner) or "focusout" (the focus left the owner)
// })
function PGS_listbox_attach(list, settings = {}) {
    if (!(list instanceof Element)) throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("listbox.attach", "the first argument must be the element of the list");

    // one controller per list: attaching again replaces the one before
    API.get(list)?.destroy();

    const floating = settings.floating instanceof Element
        ? settings.floating
        : list.parentElement?.closest('[pgs~="listbox"]') ?? list;
    const owner = settings.owner instanceof Element ? settings.owner : floating.parentElement;
    const controls = [].concat(settings.controls || []).filter(control => control instanceof Element);
    // aria-expanded belongs to a combobox (the button of a select box, the field of a search): a plain search
    // field inside the list takes aria-activedescendant only
    const expanders = controls.filter(control => control.getAttribute("role") === "combobox");
    const callbacks = settings;

    const controller = new AbortController();
    const { signal } = controller;
    let active = null;

    floating.setAttribute("aria-hidden", "true");
    expanders.forEach(control => control.setAttribute("aria-expanded", "false"));

    //## options
    const options = () => Array.from(list.querySelectorAll('[pgs~="listbox-list-option"]'));
    const navigable = option => Boolean(option) && list.contains(option) && (typeof callbacks.isNavigable === "function"
        ? Boolean(callbacks.isNavigable(option))
        : !option.hidden && option.getAttribute("aria-disabled") !== "true");
    const activeOption = () => (active && list.contains(active) ? active : null);

    const toOption = (target) => {
        if (target instanceof Element) return target;
        if (Number.isInteger(target)) return options()[target] ?? null;
        return null;
    };

    // the option the keys are on: the state active, which listbox draws, and aria-activedescendant on the
    // controls. The list scrolls to it, inside itself, without moving the page
    const setActive = (target) => {
        const option = toOption(target);
        if (active) (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(active).state.remove("active");
        active = option && navigable(option) ? option : null;

        if (!active) {
            controls.forEach(control => control.removeAttribute("aria-activedescendant"));
            return null;
        }

        if (!active.id) active.id = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("listbox-list-option");
        callbacks.onActive?.(active);
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(active).state.add("active");
        controls.forEach(control => control.setAttribute("aria-activedescendant", active.id));

        const listRect = list.getBoundingClientRect();
        const optionRect = active.getBoundingClientRect();
        const top = optionRect.top - listRect.top + list.scrollTop;
        const bottom = top + optionRect.height;
        if (top < list.scrollTop) list.scrollTop = top;
        else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
        return active;
    };

    // the next option that can be reached from index, in the direction of step; null when there is none
    const findFrom = (all, index, step) => {
        for (let current = index; current >= 0 && current < all.length; current += step) {
            if (navigable(all[current])) return all[current];
        }
        return null;
    };

    const first = () => findFrom(options(), 0, 1);
    const last = () => {
        const all = options();
        return findFrom(all, all.length - 1, -1);
    };

    // moves the active option by step (1, -1, a page): it stops at the first and at the last option, as a
    // native select does; with no active option, down starts from the first and up from the last
    const move = (step) => {
        const all = options();
        const current = all.indexOf(activeOption());
        const direction = step > 0 ? 1 : -1;

        let target;
        if (current < 0) target = direction > 0 ? findFrom(all, 0, 1) : findFrom(all, all.length - 1, -1);
        else {
            const index = Math.min(all.length - 1, Math.max(0, current + step));
            target = findFrom(all, index, direction) ?? findFrom(all, index, -direction);
        }
        return target ? setActive(target) : activeOption();
    };

    //## open & close
    const isOpen = () => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(owner).state.contains("open");

    // below the owner, or above it when there is no room below and more above; the floating element takes
    // below or above (listbox squares its corners on that side) only while it floats against the owner
    const position = () => {
        if (!isOpen()) return;

        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(owner).state.remove("openUp");
        const rect = floating.getBoundingClientRect();
        const ownerRect = owner.getBoundingClientRect();
        const up = rect.bottom > window.innerHeight && ownerRect.top > window.innerHeight - ownerRect.bottom;
        if (up) (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(owner).state.add("openUp");

        const attached = getComputedStyle(floating).position === "absolute";
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(floating).state.toggle("below", attached && !up);
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(floating).state.toggle("above", attached && up);
    };

    // opening an open list only places it again (its options may have changed)
    const open = () => {
        if (!isOpen()) {
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(owner).state.add("open");
            floating.setAttribute("aria-hidden", "false");
            expanders.forEach(control => control.setAttribute("aria-expanded", "true"));
            position();
            _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(list, "pgs:listbox:open", { owner });
            callbacks.onOpen?.();
            return;
        }
        position();
    };

    const close = () => {
        if (!isOpen()) return;

        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(owner).state.remove("open");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(owner).state.remove("openUp");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(floating).state.remove("below");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(floating).state.remove("above");
        floating.setAttribute("aria-hidden", "true");
        expanders.forEach(control => control.setAttribute("aria-expanded", "false"));
        setActive(null);
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(list, "pgs:listbox:close", { owner });
        callbacks.onClose?.();
    };

    const dismiss = (reason) => {
        close();
        callbacks.onDismiss?.(reason);
    };

    const choose = (target, event) => {
        const option = toOption(target);
        if (!navigable(option)) return;
        setActive(option);
        callbacks.onChoose?.(option, event);
    };

    //## keys
    // the keys of an open list, the same wherever one is: the arrows, Page Up and Page Down move, Home and End go
    // to the ends (in a text field they stay with the text), Enter chooses the active option, Escape closes.
    // Returns true when it handled the key, so the component handles the others (Tab, a space, letters)
    const handleKey = (event) => {
        if (!isOpen()) return false;
        const inText = event.target instanceof Element && event.target.matches("input, textarea");

        switch (event.key) {
            case "ArrowDown":
                if (event.altKey) return false;
                event.preventDefault();
                move(1);
                return true;
            case "ArrowUp":
                if (event.altKey) return false;
                event.preventDefault();
                move(-1);
                return true;
            case "PageDown":
                event.preventDefault();
                move(PAGE_STEP);
                return true;
            case "PageUp":
                event.preventDefault();
                move(-PAGE_STEP);
                return true;
            case "Home":
            case "End":
                if (inText) return false;
                event.preventDefault();
                setActive(event.key === "Home" ? first() : last());
                return true;
            case "Enter":
                if (!activeOption()) return false;
                event.preventDefault();
                choose(activeOption(), event);
                return true;
            case "Escape":
                event.preventDefault();
                dismiss("escape");
                return true;
            default:
                return false;
        }
    };

    //## pointer
    // the focus stays on the control while the pointer works the list (a field inside the floating element,
    // the search of a select box, still takes it); a click chooses the option it is on
    floating.addEventListener("mousedown", (event) => {
        if (!(event.target instanceof Element && event.target.closest("input, textarea"))) event.preventDefault();
    }, { signal });

    list.addEventListener("click", (event) => {
        const option = event.target instanceof Element ? event.target.closest('[pgs~="listbox-list-option"]') : null;
        if (option && list.contains(option)) choose(option, event);
    }, { signal });

    // a pointer down outside the owner, or the focus leaving it for another element of the page, closes the list
    document.addEventListener("pointerdown", (event) => {
        if (isOpen() && !owner.contains(event.target)) dismiss("outside");
    }, { signal });

    // the focus that leaves the page (the developer tools, another window, the bar of the browser) leaves the
    // list open: it is still where the reader left it when the page has the focus again. The focus has no
    // target yet while it moves, so the check waits for it to land
    owner.addEventListener("focusout", (event) => {
        if (!isOpen() || owner.contains(event.relatedTarget)) return;
        if (event.relatedTarget) {
            dismiss("focusout");
            return;
        }
        setTimeout(() => {
            if (isOpen() && document.hasFocus() && !owner.contains(document.activeElement)) dismiss("focusout");
        }, 0);
    }, { signal });

    //## API
    const destroy = () => {
        if (API.get(list) !== api) return;

        controller.abort();
        if (active) (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(active).state.remove("active");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(owner).state.remove("open");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(owner).state.remove("openUp");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(floating).state.remove("below");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(floating).state.remove("above");
        controls.forEach(control => control.removeAttribute("aria-activedescendant"));
        // the states this controller wrote: a list with no controller is neither hidden nor expanded
        floating.removeAttribute("aria-hidden");
        expanders.forEach(control => control.removeAttribute("aria-expanded"));
        API.delete(list);
    };

    const api = {
        element: list,
        owner,
        floating,
        open,
        close,
        toggle: () => (isOpen() ? close() : open()),
        isOpen,
        position,
        options,
        isNavigable: navigable,
        active: activeOption,
        setActive,
        move,
        first,
        last,
        choose,
        handleKey,
        destroy,
        // the controller built again on the same list with the same settings
        refresh: () => PGS_listbox_attach(list, settings),
    };
    API.set(list, api);
    return api;
}

function PGS_listbox_api(list) {
    return API.get(list);
}

const PGS_listbox = {
    attach: PGS_listbox_attach,
    api: PGS_listbox_api,
};


/***/ },

/***/ "./assets/javascript/components/_menu.js"
/*!***********************************************!*\
  !*** ./assets/javascript/components/_menu.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_menu: () => (/* binding */ PGS_menu)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _dropdown_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_dropdown.js */ "./assets/javascript/components/_dropdown.js");



const API = new WeakMap();

// the toggle looks and sits the same whichever behavior it drives, so it is built once here. It is the
// fallback: an item that holds its own menu-submenuButton never gets one
function createToggle(link) {
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = `<i pgs="icon['icon-chevronDown']" aria-hidden="true"></i>`;
    // the button draws only an icon: its name comes from the link it opens the submenu of
    const text = link.textContent.trim();
    button.setAttribute("aria-label", text ? `Show the submenu of ${text}` : "Show the submenu");

    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(button).add("_menu-submenuButton", "button").option("button").add("btnMini", "btnIconOnly", "btnText");
    link.insertAdjacentElement("afterend", button);

    return button;
}

// opens the submenu in place instead of floating it: used everywhere a dropdown would either
// overflow the viewport or hide the branch the reader is already inside
function setupAccordion(li, button, ul, signal) {
    if (!ul.id) ul.id = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("menu-submenu");
    button.setAttribute("aria-controls", ul.id);

    // a submenu nested inside a first-level dropdown changes the size of the floating panel,
    // whose position was computed for the size it had when it opened
    const dropdown = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(li).closest("dropdown");

    const setOpen = (open) => {
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(li).state.toggle("open", open);
        button.setAttribute("aria-expanded", String(open));
        if (dropdown) _dropdown_js__WEBPACK_IMPORTED_MODULE_1__.PGS_dropdown.api(dropdown)?.reposition();
    };

    setOpen((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(li).state.contains("open"));
    button.addEventListener("click", () => setOpen(!(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(li).state.contains("open")), { signal });
}

// the floating submenu has the arrow of the dropdown, pointing back at its item
function setupDropdown(li, button, ul) {
    ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(li).add("dropdown").option("dropdown").add("drpArrow");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(li).data.setValueBrackets("dropdownPosition", "bottom center");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(button).add("dropdown-button");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(ul).add("dropdown-content");
}

//# DROP DOWN MENU
function initializeMenu(MENU) {
    if (API.has(MENU)) return;

    const topLevel = MENU.querySelector("ul");
    if (!topLevel) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("menu.init", "a menu needs a ul list, skipped", MENU);
        return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    const isHorizontal = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(MENU).option("menu").contains("menuHorizontal");
    const floating = [];

    MENU.querySelectorAll("li").forEach(li => {
        const ul = li.querySelector("ul");
        if (!ul) return;

        // the toggle goes after the item's own link, never after one of a nested submenu
        const link = li.querySelector(":scope > a");
        if (!link) {
            _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("menu.init", "a menu item with a submenu needs a direct link of its own, skipped", li);
            return;
        }

        // a toggle written by hand keeps the bare name and is used as it is, with the icon of the author's
        // choice; a refresh finds the one the first pass generated and reuses it. Only when there is
        // neither is one built
        const button = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(li, ["menu-submenuButton", "_menu-submenuButton"]) || createToggle(link);

        // only the first level of a horizontal menu floats its submenu: deeper levels would
        // stack dropdown over dropdown, and a vertical menu has the room to expand in place
        const isFirstLevel = li.parentElement === topLevel;

        if (isHorizontal && isFirstLevel) {
            setupDropdown(li, button, ul);
            floating.push(li);
        } else setupAccordion(li, button, ul, signal);
    });

    function destroy() {
        // a stale instance (already replaced by a refresh) must not tear down the live one
        if (API.get(MENU) !== api) return;

        controller.abort();
        floating.forEach(li => _dropdown_js__WEBPACK_IMPORTED_MODULE_1__.PGS_dropdown.api(li)?.destroy());
        API.delete(MENU);
    }

    const api = {
        element: MENU,
        type: isHorizontal ? "horizontal" : "vertical",
        destroy,
        refresh: () => {
            const live = API.get(MENU);
            if (live && live !== api) return live;
            destroy();
            initializeMenu(MENU);
            return API.get(MENU);
        },
    };
    API.set(MENU, api);
    _dropdown_js__WEBPACK_IMPORTED_MODULE_1__.PGS_dropdown.init(MENU);
}

function PGS_menu_init(root = document) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "menu").forEach(menu => initializeMenu(menu));
}

_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_menu_init);

function PGS_menu_api(selector) {
    return API.get(selector);
}

//# EXPORT
const PGS_menu = {
    init: PGS_menu_init,
    api: PGS_menu_api
};


/***/ },

/***/ "./assets/javascript/components/_modal.js"
/*!************************************************!*\
  !*** ./assets/javascript/components/_modal.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_modal: () => (/* binding */ PGS_modal)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


//= MODAL
const EVENT_OPEN = "pgs:modal:open";
const EVENT_CLOSE = "pgs:modal:close";
const API = new WeakMap();
// the dialog of every wrapper, because the dialog leaves its wrapper on init: a destroy() and a new init
// of the same wrapper, or a refresh(), still find it
const DIALOGS = new WeakMap();
// the wrapper each dialog belongs to, to tell which modals are written inside another one's dialog
const OWNERS = new WeakMap();
// the dialogs that are open, the last one opened on top: Escape closes that one only
const STACK = [];
const ANIMATIONS = ["dialogAnimationZoom", "dialogAnimationLeft", "dialogAnimationRight", "dialogAnimationTop", "dialogAnimationBottom"];

// an element marked modal-dialog that is not a <dialog>: a <dialog> takes its place, with the same attributes and
// the same children (moved, not copied, so what they hold and their listeners stay); the element itself is gone
function toDialog(element) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("modal.init", `modal-dialog was a <${element.tagName.toLowerCase()}>: it is replaced with a <dialog>, write <dialog pgs="modal-dialog">`, element);
    const dialog = document.createElement("dialog");
    for (const { name, value } of element.attributes) dialog.setAttribute(name, value);
    dialog.append(...element.childNodes);
    element.replaceWith(dialog);
    return dialog;
}

function initializeModal(MODAL) {
    if (API.has(MODAL)) return API.get(MODAL);

    // the button of this modal, never the one of a modal written inside its dialog: a modal with no button of
    // its own (opened through the API) would otherwise take the inner one's and open on its click
    const BUTTON_OPEN = [...(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(MODAL).querySelectorAll("modal-button")].find(button => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(button).closest("modal") === MODAL) || null;
    // the panel is found by its token, modal-dialog, never by its tag: the first one of this modal, not the one
    // of a modal written inside it. It must be a <dialog> (showModal(), the top layer, Escape): any other element
    // is turned into one, keeping its attributes and its children, with a warning
    let DIALOG = DIALOGS.get(MODAL)
        || [...(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(MODAL).querySelectorAll("modal-dialog")].find(element => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(element).closest("modal") === MODAL);
    if (!DIALOG) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("modal.init", "a modal needs a modal-dialog inside its wrapper, <dialog pgs=\"modal-dialog\">", MODAL);
        return;
    }
    if (DIALOG.tagName !== "DIALOG") DIALOG = toDialog(DIALOG);
    DIALOGS.set(MODAL, DIALOG);
    OWNERS.set(DIALOG, MODAL);
    const eventController = new AbortController();
    const { signal } = eventController;
    let historyObserver = null;
    let historyTimeout = null;

    //## SELECTOR
    // a hand-written close button keeps the bare name; a generated one gets the underscore
    const DOMButtonClose = "<button pgs=\"button['btnIconOnly' 'btnMini'] background['bgBackground'] _modal-close\" type=\"button\" aria-label=\"Close\"><i pgs=\"icon['icon-close']\"></i></button>";
    const modalContentHeader = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).querySelector("modal-dialog-content-header");

    //## FOCUS
    // with no autofocus element inside, showModal() falls back to focusing the first
    // focusable descendant (per the HTML dialog spec), which makes whatever happens to sit
    // first — often a plain nav link — look pre-selected. Move focus to the header instead
    // (its text is what a screen reader should announce on open), or the dialog itself when
    // there's no header; tabindex="-1" keeps it out of the normal tab order.
    // a tabindex the author wrote stays as it is (and keeps its focus ring); the one added here is taken
    // back by teardown
    const focusTarget = modalContentHeader || DIALOG;
    const addedTabindex = !focusTarget.hasAttribute("tabindex");
    if (addedTabindex) focusTarget.setAttribute("tabindex", "-1");


    //## MERGE OPTIONS
    // Modal configuration may be authored on either wrapper or dialog. Copy only modal
    // options: other component brackets (for example flex on the wrapper) stay local.
    // modal-dialog itself, written by the author, always stays bare — its own options land on _dialog instead,
    // a second, pgs-generated-only token on the same <dialog> element that exists purely to carry them
    // (see AGENTS-DEVELOPMENT.md).
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).add("_dialog");
    // modalSheet is a bottom sheet: at the bottom, entering from the bottom and pulled down to close, the width
    // of dialogSmall (centered; the whole screen where the screen is narrower), modal (showModal(): a backdrop,
    // the top layer, no clipping by a scroller around the button). It writes those options itself, so each one
    // is merged below like an authored one. What the author already chose is kept: a size (dialogSmall,
    // dialogMedium or dialogFull) instead of dialogSmall, an animation instead of dialogAnimationBottom, and a
    // container (modalContainerID, modalContainerPGS) instead of dialogTopLevel, since a dialog in the top
    // layer stays where it is
    // an option is the wrapper's (modal) or, after a first pass, already on the dialog (_dialog)
    const hasOption = key => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(MODAL).option("modal").contains(key) || (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).option("_dialog").contains(key);
    if (hasOption("modalSheet")) {
        const authored = keys => keys.some(hasOption);
        const container = [MODAL, DIALOG].some(element => ["modalContainerID", "modalContainerPGS"].some(key => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(element).data.getValueBrackets(key) !== undefined));
        const sheet = ["dialogBottom", "dialogDragClose"];
        if (!authored(["dialogSmall", "dialogMedium", "dialogFull"])) sheet.push("dialogSmall");
        if (!authored(ANIMATIONS)) sheet.push("dialogAnimationBottom");
        if (!container) sheet.push("dialogTopLevel");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(MODAL).option("modal").add(...sheet);
    }
    for (const key of [
        "modalSheet", "dialogHistory", "dialogTopLevel", "dialogDisableBackdropClose", "dialogDragClose", "dialogSmall", "dialogMedium",
        ...ANIMATIONS, "dialogFull", "dialogCenter", "dialogLeft", "dialogRight", "dialogTop", "dialogBottom"
    ]) {
        if (!hasOption(key)) continue;
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(MODAL).option("modal").add(key);
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).option("_dialog").add(key);
    }

    // these two carry a value, so they still live in pgs-data — option() never checks pgs-data,
    // so presence is a getValueBrackets read instead of an option("modal").contains() call
    for (const key of ["modalContainerID", "modalContainerPGS"]) {
        const source = [MODAL, DIALOG].find(element => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(element).data.getValueBrackets(key) !== undefined);
        if (!source) continue;
        const value = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(source).data.getValueBrackets(key);
        for (const target of [MODAL, DIALOG]) (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(target).data.setValueBrackets(key, value);
    }

    //## OPTION ATTRIBUTES MODAL
    const dialogDisableBackdropClose = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(MODAL).option("modal").contains("dialogDisableBackdropClose");
    const dialogHistory = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(MODAL).option("modal").contains("dialogHistory");
    const modalContainerID = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(MODAL).data.getValueBrackets("modalContainerID");
    const modalContainerPGS = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(MODAL).data.getValueBrackets("modalContainerPGS");

    //## OPTION ATTRIBUTES DIALOG
    const dialogTopLevel = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).option("_dialog").contains("dialogTopLevel");
    const dialogAnimationZoom = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).option("_dialog").contains("dialogAnimationZoom");
    const dialogAnimation = ANIMATIONS.some(key => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).option("_dialog").contains(key));
    const dialogDragClose = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).option("_dialog").contains("dialogDragClose");
    const CONTENT = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).querySelector("modal-dialog-content");
    let closing = false;


    //## BUTTON CLOSE
    // a close button of this modal, not of a modal written inside its dialog
    const isOwnClose = button => {
        const wrapper = button.closest("[pgs~='modal'], [pgs*='modal[']");
        return !wrapper || wrapper === MODAL || !DIALOG.contains(wrapper);
    };
    const closesOf = root => [...(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).querySelectorAll(["modal-close", "_modal-close"])].filter(isOwnClose);
    // a close in the footer (a Cancel next to the confirm) is an action of the panel: the cross is still
    // generated, unless the author wrote a close of their own anywhere else
    const inFooter = button => button.closest("[pgs~='modal-dialog-content-footer']") !== null;
    if (![...closesOf(DIALOG), ...closesOf(MODAL)].some(button => !inFooter(button))) {
        if (modalContentHeader) modalContentHeader.insertAdjacentHTML("beforeend", DOMButtonClose);
        else DIALOG.insertAdjacentHTML("beforeend", DOMButtonClose);
    }
    // the one the API names: the cross, or the first close written outside the footer
    const BUTTON_CLOSE = closesOf(DIALOG).find(button => !inFooter(button)) || closesOf(MODAL)[0] || closesOf(DIALOG)[0];


    //## BUTTON OPEN
    // the label is a fallback, not a correction: a control the author has already named keeps
    // that name, which is the one the page is written around
    // and a label is only needed by a control with no name at all: visible text, a title, an
    // aria-labelledby or an image with an alt already name it, and an aria-label written over
    // visible text would make the spoken name differ from the one on screen (WCAG 2.5.3)
    if (BUTTON_OPEN) {
        // a native button already is one; anything else (a link, a div) is told what it does
        if (!BUTTON_OPEN.matches("button, input[type='button'], input[type='submit'], [role]")) BUTTON_OPEN.setAttribute("role", "button");

        const hasName = BUTTON_OPEN.hasAttribute("aria-label")
            || BUTTON_OPEN.hasAttribute("aria-labelledby")
            || BUTTON_OPEN.hasAttribute("title")
            || (BUTTON_OPEN.textContent || "").trim() !== ""
            || BUTTON_OPEN.querySelector("img[alt]:not([alt=''])") !== null;
        if (!hasName) BUTTON_OPEN.setAttribute("aria-label", "Open modal");
    }


    //## POSITION
    if (dialogTopLevel && !MODAL.contains(DIALOG)) MODAL.append(DIALOG);
    else if (!dialogTopLevel) {
        if (modalContainerID) {
            const container = document.getElementById(modalContainerID);
            if (container) container.append(DIALOG);
            else _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("modal.init", `no element has the id "${modalContainerID}" named by modalContainerID, so the dialog stays where it is`, MODAL);
        } else if (modalContainerPGS) {
            const container = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document).querySelector(modalContainerPGS);
            if (container) container.append(DIALOG);
            else _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("modal.init", `no element carries the pgs token "${modalContainerPGS}" named by modalContainerPGS, so the dialog stays where it is`, MODAL);
        } else document.body.append(DIALOG);
    }


    //## FN STATUS
    function statusModal(status = true) {
        // aria-expanded belongs to the control that opens the panel; it is not a <dialog> attribute
        BUTTON_OPEN?.setAttribute("aria-expanded", status);
    }

    //## FN EVENT
    // pgs:modal:open and pgs:modal:close reach every listener once, wherever it sits. The event goes
    // out on the dialog and bubbles up from there: with dialogTopLevel the dialog is still inside its
    // wrapper, so that already passes through the wrapper. A dialog moved elsewhere is not under the
    // wrapper, so the wrapper gets an event of its own, and that one would reach the ancestors the two
    // share a second time: it is stopped at the wrapper's ancestor just below the first one that
    // holds the dialog, so the shared ancestors and everything above only hear the dialog's
    function dispatchModal(name) {
        const detail = { modal: MODAL, dialog: DIALOG };
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(DIALOG, name, detail);
        if (MODAL.contains(DIALOG)) return;

        let last = MODAL;
        while (last.parentNode && !last.parentNode.contains(DIALOG)) last = last.parentNode;
        const stop = event => event.stopPropagation();
        last.addEventListener(name, stop);
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(MODAL, name, detail);
        last.removeEventListener(name, stop);
    }

    //## FN ANIMATION
    // dialogAnimation*: the panel comes in on open and goes back on close — dialogAnimationZoom
    // grows it out of the button that opened it, the way PhotoSwipe zooms a thumbnail, and
    // dialogAnimationLeft/Right/Top/Bottom slide it in from that edge of the screen. The
    // animationIn/animationOut state starts the animation — keyframes, timing, backdrop fade
    // and reduced motion all live in _modal.scss. The JavaScript only measures, for the zoom:
    // the panel is already laid out in its final place, so the offset and the scale that lay it
    // over the button go to the stylesheet as --_modal-zoom-*.
    // Returns a promise that settles when every animation the stylesheet started has finished,
    // or null when there is nothing to wait for: no panel, a zoom with no visible button to grow
    // from, or no animation at all (prefers-reduced-motion, or a theme that turns it off).
    function stopAnimation() {
        ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).state.remove("animationIn");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).state.remove("animationOut");
    }

    function animate(state) {
        stopAnimation();
        if (!dialogAnimation || !CONTENT) return null;

        if (dialogAnimationZoom) {
            if (!BUTTON_OPEN) return null;
            // measuring right after stopAnimation() also flushes the removed state, so an
            // animationOut that follows an animationIn restarts the same keyframes instead of
            // carrying on the running ones
            const from = BUTTON_OPEN.getBoundingClientRect();
            const to = CONTENT.getBoundingClientRect();
            if (!from.width || !from.height || !to.width || !to.height) return null;

            CONTENT.style.setProperty("--_modal-zoom-x", `${from.left - to.left}px`);
            CONTENT.style.setProperty("--_modal-zoom-y", `${from.top - to.top}px`);
            CONTENT.style.setProperty("--_modal-zoom-scaleX", from.width / to.width);
            CONTENT.style.setProperty("--_modal-zoom-scaleY", from.height / to.height);
        } else {
            // the same restart, with no measurement to flush it
            void CONTENT.offsetWidth;
        }
        ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).state.add(state);

        const animations = DIALOG.getAnimations({ subtree: true }).filter(animation => animation.animationName?.startsWith("modalAnimation"));
        if (!animations.length) {
            stopAnimation();
            return null;
        }
        return Promise.all(animations.map(animation => animation.finished));
    }

    //## FN DRAG CLOSE
    // dialogDragClose: on a touch screen, dragging the panel down follows the finger and fades
    // the backdrop, the way PhotoSwipe lets a photo be pulled away. Let go far or fast enough and
    // the panel carries on down and the dialog closes; otherwise it springs back. The JavaScript
    // only tracks the finger — the distance goes to --_modal-drag-y and the fade to
    // --_modal-drag-progress on the dialog — and the dragging/dragClose states hand following,
    // springing back and leaving to _modal.scss.
    const dragClose = {
        START: 10, // px of vertical travel before a touch counts as a drag
        CLOSE: 0.15, // share of the viewport height that closes on release
        VELOCITY: 0.5, // px/ms that closes on release, whatever the distance
        touch: null,

        stop() {
            this.touch = null;
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).state.remove("dragging");
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).state.remove("dragClose");
            DIALOG.style.removeProperty("--_modal-drag-y");
            DIALOG.style.removeProperty("--_modal-drag-progress");
        },

        // a drag only starts where nothing would scroll instead: not in a form field, and every
        // box between the finger and the dialog (the dialog included) already at its top
        canStart(target) {
            if (target.closest("input, textarea, select, [contenteditable]")) return false;
            for (let element = target; element; element = element.parentElement) {
                if (element.scrollTop > 0) return false;
                if (element === DIALOG) break;
            }
            return true;
        },

        start(e) {
            this.touch = null;
            // a touch inside a modal written within this one is that modal's
            if (closing || e.touches.length !== 1 || e.target.closest("dialog") !== DIALOG || !this.canStart(e.target)) return;
            const touch = e.touches[0];
            this.touch = { x: touch.clientX, y: touch.clientY, distance: 0, active: false, samples: [] };
        },

        move(e) {
            const drag = this.touch;
            if (!drag) return;
            // a second finger means a pinch, which is the browser's
            if (e.touches.length !== 1) return this.end(e, false);
            const touch = e.touches[0];

            if (!drag.active) {
                const dx = touch.clientX - drag.x;
                const dy = touch.clientY - drag.y;
                if (Math.abs(dx) < this.START && Math.abs(dy) < this.START) return;
                // sideways or upwards stays the page's: a horizontal scroller, the panel's own scroll
                if (dy <= 0 || Math.abs(dx) > dy) {
                    this.touch = null;
                    return;
                }
                // counted from here, so the panel does not jump by the threshold
                drag.active = true;
                drag.y = touch.clientY;
                stopAnimation();
                (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).state.add("dragging");
            }

            e.preventDefault();
            drag.distance = Math.max(0, touch.clientY - drag.y);
            drag.samples = [...drag.samples.filter(([time]) => e.timeStamp - time < 100), [e.timeStamp, drag.distance]];
            DIALOG.style.setProperty("--_modal-drag-y", `${drag.distance}px`);
            DIALOG.style.setProperty("--_modal-drag-progress", Math.min(drag.distance / (window.innerHeight / 2), 1));
        },

        end(e, release = true) {
            const drag = this.touch;
            if (!drag?.active) {
                this.touch = null;
                return;
            }
            // speed over the last 100ms of movement; a finger that stopped before lifting has none
            const [firstTime, firstDistance] = drag.samples[0] || [e.timeStamp, drag.distance];
            const [lastTime, lastDistance] = drag.samples.at(-1) || [e.timeStamp, drag.distance];
            const velocity = e.timeStamp - lastTime > 100 ? 0 : (lastDistance - firstDistance) / Math.max(lastTime - firstTime, 1);
            const shouldClose = release && (drag.distance > window.innerHeight * this.CLOSE || (velocity > this.VELOCITY && drag.distance > this.START));
            // back where it was: removing the state lets the stylesheet's transition take it there
            if (!shouldClose) return this.stop();

            this.touch = null;
            closing = true;
            statusModal(false);
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).state.remove("dragging");
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(DIALOG).state.add("dragClose");
            // the panel leaves from where the finger let it go, through the transitions this state
            // starts; none (reduced motion, or a theme that turns them off) closes at once
            const transitions = DIALOG.getAnimations({ subtree: true }).filter(animation => animation instanceof CSSTransition && [DIALOG, CONTENT].includes(animation.effect?.target));
            if (!transitions.length) return finishClose();
            Promise.all(transitions.map(animation => animation.finished)).then(finishClose, abandonClose);
        },
    };

    //## FN OPEN
    function openModal(e) {
        if (DIALOG.open) {
            closeModal(e);
            return;
        }
        closing = false;

        // only the other modals of the library give way: a dialog that is not one of them (a cookie notice, a
        // panel of the page) is not this modal's to close, and neither is the one this modal is written
        // inside of, which stays open under it
        document.querySelectorAll("dialog[pgs~='modal-dialog'][open]").forEach((dlg) => { if (dlg !== DIALOG && !dlg.contains(MODAL)) dlg.close(); });
        // the page is locked while a modal is open (_modal.scss): the width of its scrollbar becomes the padding
        // that keeps it in place. Measured only while no modal locks it yet: under a nested one it would read 0
        if (!document.querySelector("dialog[pgs~='modal-dialog'][open]")) {
            const root = document.documentElement;
            root.style.setProperty("--_modal-scrollbarWidth", `${Math.max(0, window.innerWidth - root.clientWidth)}px`);
        }
        // the native close puts the focus back where it was when the dialog opened. A browser that gives a
        // click to the closest focusable ancestor of the button (Safari, and Firefox on macOS: a <li tabindex="-1">
        // in a slide) would put it back on that ancestor, with its focus ring; focused first, the button is what
        // comes back
        const active = document.activeElement;
        if (BUTTON_OPEN && active !== BUTTON_OPEN && active?.contains(BUTTON_OPEN)) BUTTON_OPEN.focus({ preventScroll: true });
        statusModal(true);
        dialogTopLevel ? DIALOG.showModal() : DIALOG.show();
        STACK.splice(0, STACK.length, ...STACK.filter(dialog => dialog !== DIALOG), DIALOG);
        // respect an explicit autofocus target inside the dialog when the author set one
        // preventScroll: the dialog is focused before the opening animation moves the panel off
        // screen, and Safari would scroll the dialog to follow it there
        if (!DIALOG.querySelector("[autofocus]")) focusTarget.focus({ preventScroll: true });
        animate("animationIn")?.then(stopAnimation, () => { });
        dispatchModal(EVENT_OPEN);
    }

    //## FN CLOSE
    function closeModal(e) {
        // a second request while the closing animation is still running changes nothing
        if (closing) return;
        statusModal(false);
        const animationOut = DIALOG.open ? animate("animationOut") : null;
        if (!animationOut) return finishClose();
        closing = true;
        // a rejected promise means the animation was cancelled. A native close that removed the state
        // already owns the dialog's state; anything else (the dialog hidden halfway, say) leaves it open
        // and the request unanswered, so the close the visitor asked for is finished here
        animationOut.then(finishClose, abandonClose);
    }

    function finishClose() {
        closing = false;
        DIALOG.close();
        stopAnimation();
        dragClose.stop();
    }

    // the animation of a close was cancelled by something other than the dialog's own close
    function abandonClose() {
        if (closing && DIALOG.open) finishClose();
    }

    function forceOpen(e) {
        if (!DIALOG.open) openModal(e);
    }

    function forceClose(e) {
        if (DIALOG.open) closeModal(e);
    }

    //## fn OPEN ON HISTORY
    function openModalOnHistory() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('modal') !== BUTTON_OPEN?.id) return;
        BUTTON_OPEN.scrollIntoView({ behavior: 'smooth' });
        openModal();
    }


    //# OPEN
    // a link that opens a modal does not also go where its href points
    BUTTON_OPEN?.addEventListener("click", (e) => {
        if (BUTTON_OPEN.matches("a[href]")) e.preventDefault();
        openModal(e);
    }, { signal });
    // preventDefault suppresses the native click a real <button>/<a> already fires for Enter/Space
    // on its own — without it, that native click ran right after this one and, finding the dialog
    // already open, toggled it straight back closed
    BUTTON_OPEN?.addEventListener("keydown", (e) => {
        if (DIALOG.open || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault();
        openModal(e);
    }, { signal });

    //# CLOSE
    // every way the dialog closes ends in this native event — the close button, the backdrop, Escape, a
    // drag, the browser's back button, or a plain dialog.close() — so pgs:modal:close goes out from here
    // a modal written inside this dialog goes with it: its button is no longer on screen
    function closeNested() {
        const at = STACK.indexOf(DIALOG);
        if (at !== -1) STACK.splice(at, 1);
        document.querySelectorAll("dialog[pgs~='modal-dialog'][open]").forEach(dlg => { if (dlg !== DIALOG && DIALOG.contains(OWNERS.get(dlg))) dlg.close(); });
    }

    DIALOG.addEventListener("close", () => {
        statusModal(false);
        closing = false;
        stopAnimation();
        dragClose.stop();
        closeNested();
        dispatchModal(EVENT_CLOSE);
    }, { signal });
    // Escape on a showModal() dialog closes it natively, with no time left for the closing
    // animation: take the cancel over and close through closeModal instead
    if (dialogAnimation) DIALOG.addEventListener("cancel", e => {
        e.preventDefault();
        closeModal(e);
    }, { signal });
    // a click lands on the closest ancestor of where the press and the release happened: a press inside the
    // panel (selecting text) released on the backdrop would be a click on the dialog. Only a press that
    // also started on the backdrop closes it; a click with no press before it (a script, the keyboard) does
    let pressTarget = null;
    DIALOG.addEventListener("pointerdown", e => { pressTarget = e.target; }, { signal, capture: true });
    // a dialog opened with show() does not get Escape from the browser (only showModal() does): the key is
    // read here, wherever the focus is, unless something already used it
    if (!dialogTopLevel) document.addEventListener("keydown", e => {
        if (e.key !== "Escape" || e.defaultPrevented || !DIALOG.open || STACK.at(-1) !== DIALOG) return;
        e.preventDefault();
        closeModal(e);
    }, { signal });
    DIALOG.addEventListener("click", e => {
        const pressedOnBackdrop = pressTarget === null || pressTarget === DIALOG;
        pressTarget = null;
        if (e.target == DIALOG && pressedOnBackdrop && !dialogDisableBackdropClose) closeModal(e);
    }, { signal });
    // every close of this modal inside its dialog closes it, the cross and a Cancel in the footer alike: one
    // listener on the dialog, so a close added later by a script works too
    DIALOG.addEventListener("click", e => {
        const button = e.target.closest?.("[pgs~='modal-close'], [pgs~='_modal-close']");
        if (button && DIALOG.contains(button) && isOwnClose(button) && button !== BUTTON_OPEN) closeModal(e);
    }, { signal });
    // a close written on the wrapper, outside the dialog. A modal-button that is also the modal-close is a
    // toggle: its open handler already closes an open dialog, and a second listener on it would close the
    // dialog it has just opened
    for (const button of closesOf(MODAL)) {
        if (button !== BUTTON_OPEN && !DIALOG.contains(button)) button.addEventListener("click", e => closeModal(e), { signal });
    }

    //# DRAG CLOSE
    // touchmove is not passive: once a drag has started it has to stop the page from scrolling
    if (dialogDragClose && CONTENT) {
        DIALOG.addEventListener("touchstart", e => dragClose.start(e), { signal, passive: true });
        DIALOG.addEventListener("touchmove", e => dragClose.move(e), { signal, passive: false });
        DIALOG.addEventListener("touchend", e => dragClose.end(e), { signal });
        DIALOG.addEventListener("touchcancel", e => dragClose.end(e, false), { signal });
    }

    //# UPDATE HISTORY
    if (dialogHistory && BUTTON_OPEN?.id) {
        historyTimeout = window.setTimeout(openModalOnHistory, 1);

        // keeps the URL in step with the dialog's own "open" attribute
        historyObserver = new MutationObserver(() => {
            let isOpen = DIALOG.hasAttribute("open");
            try {
                const url = new URL(window.location.href);
                const params = new URLSearchParams(url.search);
                // the address says which modal is open: one that closes while it names another (this one
                // closing because that one is opening) leaves it alone
                if (!isOpen && params.get('modal') !== BUTTON_OPEN.id) return;
                isOpen ? params.set('modal', BUTTON_OPEN.id) : params.delete('modal');
                url.search = params.toString() ? `?${params.toString()}` : "";
                // the address already says so when the change came from the history itself (back,
                // forward, or a page loaded with ?modal=): a second entry would wipe the forward stack
                if (url.href === window.location.href) return;
                // opening adds an entry, so Back closes the modal; closing takes the address of that entry
                // back instead of adding another, so Back after a close leaves the page instead of opening
                // the modal again
                window.history[isOpen ? "pushState" : "replaceState"]({ modal: BUTTON_OPEN.id, open: isOpen }, "", url);
            } catch (_) { }
        });
        historyObserver.observe(DIALOG, { attributes: true, attributeFilter: ["open"] });

        // back and forward in the browser open and close the dialog to match
        window.addEventListener("popstate", () => {
            try {
                const params = new URLSearchParams(window.location.search);
                const shouldOpen = params.get('modal') === BUTTON_OPEN.id;
                if (shouldOpen && !DIALOG.open) openModal();
                if (!shouldOpen && DIALOG.open) closeModal()
            } catch (_) { }
        }, { signal });
    }

    // closeDialog is true for the public destroy(): the dialog is closed when it is open, and one
    // that was moved out of its wrapper is removed together with a wrapper that is gone from the
    // page, so it does not stay orphaned in the body. refresh() tears down without either, because
    // it rebuilds on the same wrapper and dialog
    function teardown(closeDialog) {
        // a stale instance (already replaced by a refresh) must not tear down the live one
        if (API.get(MODAL) !== api) return;

        const wasOpen = closeDialog && DIALOG.open;
        eventController.abort();
        stopAnimation();
        dragClose.stop();
        historyObserver?.disconnect();
        if (historyTimeout !== null) window.clearTimeout(historyTimeout);
        API.delete(MODAL);
        if (addedTabindex) focusTarget.removeAttribute("tabindex");

        // the listeners are gone, so the close the dialog fires natively is announced here
        if (wasOpen) {
            closing = false;
            statusModal(false);
            DIALOG.close();
            closeNested();
            dispatchModal(EVENT_CLOSE);
        }

        if (closeDialog && !MODAL.isConnected && !MODAL.contains(DIALOG)) {
            DIALOG.remove();
            DIALOGS.delete(MODAL);
        }
    }

    const api = {
        element: MODAL,
        button: BUTTON_OPEN,
        dialog: DIALOG,
        closeButton: BUTTON_CLOSE,
        open: forceOpen,
        close: forceClose,
        toggle: openModal,
        refresh: () => {
            const live = API.get(MODAL);
            if (live && live !== api) return live;
            teardown(false);
            return initializeModal(MODAL);
        },
        destroy: () => teardown(true),
        isOpen: () => DIALOG.open,
    };

    API.set(MODAL, api);
    return api;
}

function PGS_modal_init(root = document) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "modal").forEach(MODAL => initializeModal(MODAL));
}

//# INIT PGS_modal
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_modal_init);

//# API
function PGS_modal_api(element) {
    return API.get(element);
}

const PGS_modal = {
    init: PGS_modal_init,
    api: PGS_modal_api
};


/***/ },

/***/ "./assets/javascript/components/_notification.js"
/*!*******************************************************!*\
  !*** ./assets/javascript/components/_notification.js ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_notification: () => (/* binding */ PGS_notification)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _alerts_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_alerts.js */ "./assets/javascript/components/_alerts.js");
/* harmony import */ var _modal_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./_modal.js */ "./assets/javascript/components/_modal.js");




// the bells already bound (their listener lives as long as the bell), and the notificationLoad
// elements already read
const BELLS = new WeakSet();
const LOADED = new WeakSet();

//# PGS_notification
// the group manager: one modal that holds the scrollable panel, every notificationBell that opens
// it, and the counter and empty state. It only reads its data and hands it to the shared alert
// engine (see _alerts.js): every message inside the panel is that alert card, built dismissible,
// with its buttons, never timed by default.
const fn_notification = {
    _defaults: {
        emptyMessage: "No notifications",
        panelCloseTitle: "Close"
    },
    // a bell can say where the panel opens: a side (dialogLeft, dialogRight), a height (dialogTop,
    // dialogBottom), or dialogCenter for the middle. Each axis it leaves out keeps the default,
    // and the size is never a bell's business
    _positions: ["dialogLeft", "dialogRight", "dialogTop", "dialogBottom", "dialogCenter"],
    _animations: ["dialogAnimationLeft", "dialogAnimationRight"],
    _modal: null,
    _panelController: null,
    _missingBellReported: false,

    _getContainer() {
        return (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document).querySelector("_notification");
    },

    // the count only ever changes through a card's own close animation (dismiss click, a button
    // that closes, or deleteAll below), so this one listener covers every case.
    // Deferred a tick: the event fires before the card is actually removed from the DOM
    _bindContainer(container, signal) {
        container.addEventListener("pgs:alert:close", () => {
            setTimeout(() => fn_notification._updateBellCounter(), 0);
        }, { signal });
    },

    // the one modal every bell opens, built the first time anything needs it: the first
    // notification, or the first click on a bell. It is not authored anywhere on the page
    _ensureModal() {
        if (this._modal?.isConnected) return this._modal;

        // a panel that left the page takes its listeners with it
        this._panelController?.abort();
        this._panelController = new AbortController();
        const { signal } = this._panelController;

        const modal = document.createElement("div");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(modal).add("modal").option("modal").add("dialogRight", "dialogTop", "dialogSmall", "dialogAnimationRight");

        const dialog = document.createElement("dialog");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dialog).add("modal-dialog", "_notification-dialog");

        const content = document.createElement("div");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(content).add("modal-dialog-content", "_notification");
        content.setAttribute("aria-live", "polite");
        content.setAttribute("aria-relevant", "additions");
        this._bindContainer(content, signal);

        // the panel closes from its own button, the one pgs.modal picks up inside the dialog. Written
        // first, it sits above the first notification
        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.textContent = this._defaults.panelCloseTitle;
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(closeButton).add("button", "_modal-close", "_notification-close").option("button").add("btnMini");
        content.appendChild(closeButton);

        dialog.appendChild(content);
        modal.appendChild(dialog);
        document.body.appendChild(modal);
        _modal_js__WEBPACK_IMPORTED_MODULE_2__.PGS_modal.init(modal);

        // the bells say whether the panel is open, whichever way it got opened or closed
        modal.addEventListener("pgs:modal:open", () => this._setBellsExpanded(true), { signal });
        modal.addEventListener("pgs:modal:close", () => this._setBellsExpanded(false), { signal });

        this._modal = modal;
        this._updateBellCounter();
        return modal;
    },

    _getBells(root = document) {
        return _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "notificationBell");
    },

    _setBellsExpanded(expanded) {
        this._getBells().forEach(bell => bell.setAttribute("aria-expanded", String(expanded)));
    },

    // puts the position this bell asks for on the one modal. Only ever called while the panel is
    // closed: moving an open panel would make it jump. The slide comes in from the side it ends up on
    _applyPosition(bell) {
        const wanted = this._positions.filter(key => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(bell).option("notificationBell").contains(key));
        const side = wanted.find(key => key === "dialogLeft" || key === "dialogRight") ?? "dialogRight";
        const height = wanted.find(key => key === "dialogTop" || key === "dialogBottom") ?? "dialogTop";
        const flags = wanted.includes("dialogCenter")
            ? ["dialogCenter"]
            : [side, height, side === "dialogLeft" ? "dialogAnimationLeft" : "dialogAnimationRight"];

        // pgs.modal moves the dialog out of its wrapper, so it is asked for rather than searched for
        const dialog = _modal_js__WEBPACK_IMPORTED_MODULE_2__.PGS_modal.api(this._modal).dialog;
        [[this._modal, "modal"], [dialog, "_dialog"]].forEach(([element, token]) => {
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(element).option(token).remove(...this._positions, ...this._animations).add(...flags);
        });
    },

    // a bell is a plain button: it only asks the one modal to toggle
    _bindBells(root = document) {
        this._getBells(root).forEach(bell => {
            if (BELLS.has(bell)) return;

            BELLS.add(bell);
            this._missingBellReported = false;

            // a hand-written counter keeps the bare name; a generated one gets the underscore,
            // so this is the one place that has to check for either
            if (!(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(bell).querySelector(["notificationBell-counter", "_notificationBell-counter"])) {
                const counter = document.createElement("span");
                (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(counter).add("_notificationBell-counter");
                bell.appendChild(counter);
            }

            bell.setAttribute("aria-haspopup", "dialog");
            bell.setAttribute("aria-expanded", String(Boolean(this._modal?.isConnected && _modal_js__WEBPACK_IMPORTED_MODULE_2__.PGS_modal.api(this._modal)?.isOpen())));
            bell.addEventListener("click", () => {
                const modal = this._ensureModal();
                const api = _modal_js__WEBPACK_IMPORTED_MODULE_2__.PGS_modal.api(modal);

                // open already: this click closes it, and nothing moves
                if (!api.isOpen()) this._applyPosition(bell);
                api.toggle();
            });
        });
    },

    _add(type, options) {
        const scope = `notification.${type}`;

        // a notification fired from a script in the head, before the body is parsed, has no panel
        // to go in yet: it is added once the document is ready
        if (!document.body) {
            if (document.readyState === "loading") _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(() => this._add(type, options));
            else _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn(scope, "the document has no <body>, so the notification was not added");
            return;
        }

        const config = _alerts_js__WEBPACK_IMPORTED_MODULE_1__.fn_alert._toOptions(options, scope);
        const notification = _alerts_js__WEBPACK_IMPORTED_MODULE_1__.fn_alert.create(type, {
            ...config,
            component: "_alert",
            dismissible: true,
            // the dismiss button draws dismissIcon (a cross by default), so closeTitle is its accessible name
            closeTitle: config.closeTitle ?? "Close notification"
        });

        // the notification is kept either way, so a bell added later still shows it; but with no
        // bell there is nothing to open the panel from, and that is worth saying out loud
        if (!this._getBells().length && !this._missingBellReported) {
            this._missingBellReported = true;
            _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn(scope, "no notificationBell on the page, so nothing can open the panel that holds this notification");
        }

        this._ensureModal();
        this._getContainer().appendChild(notification);
        this._updateBellCounter();
    },

    // only loops and asks each card to close itself the same way its own dismiss button would;
    // the close animation and the pgs:alert:close event are the engine's job, not this one's
    deleteAll() {
        const containerNotification = this._getContainer();
        if (!containerNotification) return;

        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(containerNotification).querySelectorAll("_alert").forEach(element => element.pgsAlertClose());
    },

    _updateBellCounter() {
        const container = this._getContainer();
        const count = container ? (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(container).querySelectorAll("_alert").length : 0;

        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document).querySelectorAll(["notificationBell-counter", "_notificationBell-counter"]).forEach(counter => {
            counter.textContent = count > 0 ? count : "";
        });

        if (!container) return;

        let emptyMessage = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(container).querySelector("_notification-empty");

        if (count === 0) {
            if (!emptyMessage) {
                emptyMessage = document.createElement("p");
                (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(emptyMessage).add("_notification-empty");
                container.appendChild(emptyMessage);
            }
            emptyMessage.textContent = this._defaults.emptyMessage;
        } else {
            emptyMessage?.remove();
        }
    },

    load(root = document) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "notificationLoad").forEach(element => {
            if (LOADED.has(element)) return;

            LOADED.add(element);
            _alerts_js__WEBPACK_IMPORTED_MODULE_1__.fn_alert.fromData(element, "notification").forEach(({ type, options }) => this._add(type, options));
            element.remove();
        });
    }
};

//# TRIGGER
// opening/closing the panel is the one modal's job; every notificationBell just asks it to toggle
function PGS_notificationLoad_init(root = document) {
    fn_notification._bindBells(root);
    fn_notification.load(root);
    fn_notification._updateBellCounter();
}

const PGS_notification = {
    init: PGS_notificationLoad_init,
    trigger: PGS_notificationLoad_init,
    error: (options = {}) => fn_notification._add("error", options),
    success: (options = {}) => fn_notification._add("success", options),
    info: (options = {}) => fn_notification._add("info", options),
    warning: (options = {}) => fn_notification._add("warning", options),
    neutral: (options = {}) => fn_notification._add("neutral", options),
    deleteAll: () => fn_notification.deleteAll()
};


//# EXECUTE
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_notificationLoad_init);


/***/ },

/***/ "./assets/javascript/components/_pageNav.js"
/*!**************************************************!*\
  !*** ./assets/javascript/components/_pageNav.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_pageNav: () => (/* binding */ PGS_pageNav)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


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

const pageNavUtil = {
    // the name a panel is addressed by in the URL hash: its pageNavHash[...], or its own id when it has none.
    // With pageNavHash the hash names no element (the panel's id, if any, is another one), so the browser
    // has nothing to scroll to and none of the hash juggling below is needed; it is kept for a panel
    // addressed by its id, which the browser would otherwise scroll to while the page loads
    keyOf(panel) {
        return (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(panel).data.getValueBrackets("pageNavHash") || panel.id;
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
    const panelsRoot = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(pageNav).querySelector("pageNav-panels");
    // every pageNav-list is its own <nav>: the desktop sidebar and the one inside the
    // mobile dialog both hold the same links, kept in sync together, so items are read
    // across every list at once instead of assuming there is only one
    const items = Array.from((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(pageNav).querySelectorAll("pageNav-list-item"));
    const panelItems = panelsRoot ? Array.from((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(panelsRoot).querySelectorAll("pageNav-panels-content")) : [];
    const keyOf = pageNavUtil.keyOf;

    if (!panelItems.length) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("pageNav.init", "the pageNav has no pageNav-panels-content inside a pageNav-panels, so it was not initialized", pageNav);
        return null;
    }
    if (!items.length) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("pageNav.init", "the pageNav has no pageNav-list-item, so it was not initialized", pageNav);
        return null;
    }

    // a pageNavHash that is also the id of an element brings the scroll back: the browser jumps to that element
    panelItems.forEach(panel => {
        const hash = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(panel).data.getValueBrackets("pageNavHash");
        if (hash && pageNavUtil.hashNamesElement(hash)) {
            _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("pageNav.init", `pageNavHash[${hash}] is also the id of an element, so the browser scrolls to it when the page opens on that panel: give one of the two another name`, panel);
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
        current: panelItems.find(panel => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(panel).state.contains("active")) || panelItems[0],
        // the hash the panels on screen were selected for. A navigation reaches select() once,
        // by whichever way arrives first: instance.select() applies the panel right away and
        // records the hash it just set, so the hashchange that hash raises finds it applied
        appliedHash: window.location.hash,

        // a panel is addressed by its pageNavHash (or its own id), matched against an item's href
        // fragment, so no extra bookkeeping is needed to keep several lists and one panel set in agreement
        panelIdFor(item) {
            const href = item.getAttribute("href") || "";
            return href.startsWith("#") ? href.slice(1) : null;
        },

        // the links of the current panel are the current page, unless the panels are out of sight: on the
        // first screen of pageNavDrillDown the list is alone, and no link stands for a page on screen. The
        // CSS decides when the panels hide, so this reads it rather than repeating the breakpoint
        markItems() {
            const listAlone = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(pageNav).state.contains("home") && this.panelsRoot.getClientRects().length === 0;
            this.items.forEach(item => {
                if (!listAlone && this.panelIdFor(item) === keyOf(this.current)) item.setAttribute("aria-current", "page");
                else item.removeAttribute("aria-current");
            });
        },

        itemsFor(panelId) {
            return this.items.filter(item => this.panelIdFor(item) === panelId);
        },

        // home: the URL names no panel. The current panel is still shown (a wide layout keeps it beside the
        // list), and the root carries the state home, which pageNavDrillDown reads on a narrow screen to show
        // the list on its own, as the first screen
        select(panelId, { resetScroll = true, home = false } = {}) {
            const panel = this.panelItems.find(item => keyOf(item) === panelId);
            const wasHome = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(pageNav).state.contains("home");
            this.current = panel;
            this.appliedHash = window.location.hash;

            // leaving the list for a panel: where the list was scrolled to is kept for the way back, and the
            // history entry of the panel is marked, so the back button knows the list is the entry before it
            if (wasHome && !home) {
                this.homeScroll = window.scrollY;
                if (window.location.hash) history.replaceState({ ...history.state, pgsPageNavFromHome: true }, "");
            }
            ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(pageNav).state.toggle("home", home);
            this.markItems();

            this.panelItems.forEach(item => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(item).state.toggle("active", item === panel));

            // closes whichever nav the reader just used when it lives inside a dialog (the
            // mobile "Browse docs" panel), the same way any other navigation should tidy up
            // after itself
            this.itemsFor(keyOf(panel)).forEach(item => item.closest("dialog[open]")?.close());

            if (resetScroll) window.scrollTo({ top: 0, behavior: "instant" });

            _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(pageNav, "pgs:pageNav:change", { panel, items: this.itemsFor(keyOf(panel)), home });
        },

        // back to the list: the URL no longer names a panel (the back button, or a back move of the browser
        // onto the entry with no hash), and the page is scrolled where the list was left
        home() {
            if ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(pageNav).state.contains("home")) return;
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
            history.replaceState(history.state, "", window.location.pathname + window.location.search);
            this.home();
        },

        idFromHash(hash) {
            const id = hash.slice(1);
            return id && this.panelItems.some(panel => keyOf(panel) === id) ? id : null;
        },

        fromHash() {
            return this.idFromHash(window.location.hash);
        },
    };

    window.addEventListener("hashchange", () => {
        const id = nav.fromHash();
        if (id && window.location.hash !== nav.appliedHash) nav.select(id);
        else if (!window.location.hash) nav.home();
    }, { signal });

    // a screen that turns wide or narrow shows or hides the panels beside the list: the marks follow. An
    // observer of the page rather than the resize event, so it reads the layout once it has settled
    const resizeObserver = new ResizeObserver(() => nav.markItems());
    resizeObserver.observe(document.documentElement);
    signal.addEventListener("abort", () => resizeObserver.disconnect());

    // every pageNav-back, the ones written later included
    pageNav.addEventListener("click", (event) => {
        if (!(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(event.target).closest("pageNav-back")) return;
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
            if (!panelId || !nav.panelItems.some(panel => keyOf(panel) === panelId)) {
                throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("pageNav.select", `no pageNav-panels-content has the name (pageNavHash) or id "${panelId}"`);
            }
            window.location.hash = panelId;
            nav.select(panelId);
        },
        getCurrent: () => nav.panelItems.indexOf(nav.current),
        getCurrentPanel: () => nav.current,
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
    // (a refresh) reads the live one, and leaves the URL as it is
    const firstInit = !loadHashTaken.has(pageNav);
    loadHashTaken.add(pageNav);
    const initialPanelId = nav.idFromHash(firstInit ? loadHash : window.location.hash);

    // only a hash that is also the id of an element makes the browser scroll: with pageNavHash the URL is left alone
    const juggleHash = initialPanelId && firstInit && pageNavUtil.hashNamesElement(initialPanelId);

    if (juggleHash) pageNavUtil.stripHash();
    nav.select(initialPanelId || keyOf(nav.current), { resetScroll: false, home: !initialPanelId });
    if (juggleHash) pageNavUtil.restoreHash(initialPanelId, () => keyOf(nav.current) === initialPanelId, signal);

    return api;
}

function PGS_pageNav_init(root = document) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "pageNav").forEach((pageNav) => {
        if (API.has(pageNav)) return;

        PGS_pageNav_build(pageNav);
    });
}

_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_pageNav_init);

function PGS_pageNav_api(selector) {
    return API.get(selector);
}

const PGS_pageNav = {
    init: PGS_pageNav_init,
    api: PGS_pageNav_api,
};


/***/ },

/***/ "./assets/javascript/components/_range.js"
/*!************************************************!*\
  !*** ./assets/javascript/components/_range.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_range: () => (/* binding */ PGS_range)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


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
        throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("range.init", "root must be a Document or an Element");
    }

    const inputs = Array.from(root.querySelectorAll(SELECTOR));
    if (root instanceof Element && root.matches(SELECTOR)) inputs.unshift(root);

    inputs.forEach(input => {
        if (API.has(input)) return;

        PGS_range_build(input);
    });
}

_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_range_init);

//# API
function PGS_range_api(selector) {
    return API.get(selector);
}

const PGS_range = {
    init: PGS_range_init,
    api: PGS_range_api
};


/***/ },

/***/ "./assets/javascript/components/_search.js"
/*!*************************************************!*\
  !*** ./assets/javascript/components/_search.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_search: () => (/* binding */ PGS_search)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _listbox_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_listbox.js */ "./assets/javascript/components/_listbox.js");



const API = new WeakMap();
// the searches that are open, or have a debounce or a request still pending: what a pointerdown
// outside them has to close and cancel (kept until that pointerdown, so it stays short)
const ACTIVE_SEARCHES = new Set();

const DEFAULT_OPTIONS = {
    minLength: 2,
    debounce: 200,
    limit: 6,
    submitOnSelect: false,
    searchOnFocus: true,
    source: null,
    onSelect: null,
};

const Search = {
    normalizeItem(item) {
        if (typeof item === "string" || typeof item === "number") {
            const value = String(item).trim();
            return value ? { label: value, value, disabled: false, icon: "", group: "", data: item } : null;
        }

        if (!item || typeof item !== "object") return null;

        const label = String(item.label ?? item.value ?? "").trim();
        if (!label) return null;

        return {
            label,
            value: String(item.value ?? label),
            disabled: Boolean(item.disabled),
            // markup of the item's own icon, written by the author's source: it replaces searchIconSuggestion for this item
            icon: typeof item.icon === "string" ? item.icon.trim() : "",
            // the group the item belongs to: the items that follow each other with the same group get one heading
            group: typeof item.group === "string" ? item.group.trim() : "",
            data: Object.prototype.hasOwnProperty.call(item, "data") ? item.data : item,
        };
    },

    normalizeOptions(current, options = {}) {
        const next = { ...current, ...options };
        next.minLength = Math.max(0, Number.parseInt(next.minLength, 10) || 0);
        next.debounce = Math.max(0, Number.parseInt(next.debounce, 10) || 0);
        next.limit = Math.max(1, Number.parseInt(next.limit, 10) || DEFAULT_OPTIONS.limit);
        next.submitOnSelect = Boolean(next.submitOnSelect);
        next.searchOnFocus = Boolean(next.searchOnFocus);
        next.source = typeof next.source === "function" || Array.isArray(next.source) ? next.source : null;
        next.onSelect = typeof next.onSelect === "function" ? next.onSelect : null;
        return next;
    },

    // opening, closing and placing the list (below the form, or above it without room below) is the work of
    // the listbox controller attached to it, the same as for the list of a select box
    closeSearch(search) {
        const data = API.get(search);
        if (!data) return;

        data.listbox.close();
        ACTIVE_SEARCHES.delete(search);
    },

    openSearch(search, force = false) {
        const data = API.get(search);
        if (!data || (!force && data.items().length === 0)) return;

        data.listbox.open();
        ACTIVE_SEARCHES.add(search);
    },

    placeholderText(search, options) {
        const template = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(search).data.getValueBrackets("searchPlaceholder") || "Type at least {minLength} characters";
        return template.replace("{minLength}", options.minLength);
    },

    suggestionIcon(search) {
        return (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(search).data.getValueBrackets("searchIconSuggestion") || "<i pgs=\"icon['icon-magnifyingGlass']\"></i>";
    },

    noResultsText(search) {
        return (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(search).data.getValueBrackets("searchNoResults") || "No results found";
    },
};

// initialOptions is what a refresh() hands over: the options are not markup, so rebuilding the
// instance does not read them again
function initializeSearch(search, initialOptions = DEFAULT_OPTIONS) {
    if (API.has(search)) return API.get(search);

    // the field is found by its token, search-input, never by its tag (an input or a textarea)
    const input = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(search, "search-input");
    // the box of the suggestions, written empty as a direct child of the form: an element that can hold the list
    // (a <div>), not a list itself
    const panel = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(search, "search-suggestions");
    if (!input || !panel) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("search.init", "a search needs a search-input and a search-suggestions box as its direct child", search);
        return;
    }
    if (panel.matches("ul, ol")) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("search.init", "search-suggestions is the box of the suggestions, which holds their list: write it as a <div>, not a <ul>", search);
        return;
    }

    const eventController = new AbortController();
    const { signal } = eventController;

    if (!input.id) input.id = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("search-input");

    // the box is the listbox (box, list, message: see Listbox) and the element that opens. The JavaScript builds
    // in it the list of the suggestions (the listbox-list) and, under it, the message (type more, nothing found)
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(panel).add("listbox");

    const list = document.createElement("ul");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(list).add("_search-suggestions-list");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(list).add("listbox-list");
    list.id = panel.id ? `${panel.id}-list` : _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("search-suggestions-list");
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-labelledby", input.id);

    const message = document.createElement("p");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(message).add("_search-suggestions-message");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(message).add("listbox-message");
    message.setAttribute("role", "status");
    message.hidden = true;
    panel.replaceChildren(list, message);

    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-haspopup", "listbox");
    input.setAttribute("aria-controls", list.id);
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("autocomplete", "off");

    let options = { ...initialOptions };
    let items = [];
    let timer = null;
    // true while select() gives the focus back to the field, so that focus does not search again
    let refocusing = false;
    let controller = null;
    let requestNumber = 0;

    function setLoading(loading) {
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(search).state.toggle("loading", loading);
        input.setAttribute("aria-busy", String(loading));
    }

    // the list behaves as every list of options does (listbox): it opens and closes, it is placed, the keys
    // and the pointer move the active option and choose. A choice selects the suggestion; the reader closing
    // the list (Escape, a pointer or the focus outside) also cancels what was still pending
    const listbox = _listbox_js__WEBPACK_IMPORTED_MODULE_1__.PGS_listbox.attach(list, {
        owner: search,
        floating: panel,
        controls: input,
        onChoose: option => select(Number.parseInt(option.dataset.index, 10)),
        onDismiss: () => {
            cancel();
            ACTIVE_SEARCHES.delete(search);
        },
    });

    // the index of the suggestion the keys are on, -1 without one
    function activeIndex() {
        const option = listbox.active();
        return option ? Number.parseInt(option.dataset.index, 10) : -1;
    }

    function setActiveIndex(index) {
        listbox.setActive(Number.isInteger(index) && index >= 0 ? index : null);
    }

    function clear() {
        items = [];
        list.replaceChildren();
        message.hidden = true;
        message.textContent = "";
        Search.closeSearch(search);
    }

    function cancel() {
        if (timer !== null) window.clearTimeout(timer);
        timer = null;
        if (controller) controller.abort();
        controller = null;
        requestNumber += 1;
        setLoading(false);
    }

    function render(nextItems) {
        items = Array.from(nextItems || [])
            .map(Search.normalizeItem)
            .filter(Boolean)
            .slice(0, options.limit);

        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(search).state.remove("error");

        if (!items.length) {
            showNoResults();
            return items;
        }

        const fragment = document.createDocumentFragment();
        let group = "";
        items.forEach((item, index) => {
            // a heading over the items of a group, whenever the group changes; the keys and the pointer skip it
            if (item.group && item.group !== group) {
                const heading = document.createElement("li");
                (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(heading).add("_search-suggestions-list-group");
                (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(heading).add("listbox-list-group");
                heading.setAttribute("role", "presentation");
                heading.textContent = item.group;
                fragment.append(heading);
            }
            group = item.group;

            const option = document.createElement("li");
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(option).add("_search-suggestions-list-item");
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(option).add("listbox-list-option");
            option.id = `${list.id}-option-${index}`;
            option.dataset.index = String(index);
            option.setAttribute("role", "option");
            option.setAttribute("aria-selected", "false");
            option.setAttribute("aria-disabled", String(item.disabled));
            // the icon is markup the author wrote (the item's own, or the one of the search); the label comes
            // from the source, which can be remote
            option.innerHTML = (item.icon || Search.suggestionIcon(search)) + _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.escapeHtml(item.label);
            fragment.append(option);

        });

        list.replaceChildren(fragment);
        message.hidden = true;
        Search.openSearch(search);

        return items;
    }

    async function resolveSource(query, signal) {
        if (Array.isArray(options.source)) {
            // capitals and accents do not count: "citta" finds "Città"
            const normalizedQuery = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.normalizeText(query);
            return options.source.filter(item => {
                const normalized = Search.normalizeItem(item);
                return normalized && _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.normalizeText(normalized.label).includes(normalizedQuery);
            });
        }

        if (typeof options.source !== "function") return [];
        return await options.source({
            query,
            signal,
            limit: options.limit,
            element: search,
            input,
        });
    }

    async function runSearch(query = input.value) {
        cancel();
        clear();

        const normalizedQuery = String(query ?? "").trim();
        if (normalizedQuery.length < options.minLength || !options.source) return [];

        const currentRequest = requestNumber;
        controller = new AbortController();
        const currentController = controller;
        setLoading(true);
        ACTIVE_SEARCHES.add(search);

        try {
            const result = await resolveSource(normalizedQuery, currentController.signal);
            if (currentRequest !== requestNumber || currentController.signal.aborted) return [];
            return render(result);
        } catch (error) {
            if (error?.name === "AbortError") return [];
            if (currentRequest !== requestNumber) return [];

            clear();
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(search).state.add("error");
            _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(search, "pgs:search:error", { error, query: normalizedQuery });
            return [];
        } finally {
            if (controller === currentController) controller = null;
            if (currentRequest === requestNumber) setLoading(false);
        }
    }

    // a message in place of the suggestions, under the empty list: how many letters to type, nothing found
    function showMessage(text) {
        items = [];
        list.replaceChildren();
        message.textContent = text;
        message.hidden = false;
        Search.openSearch(search, true);
    }

    function showPlaceholder() {
        showMessage(Search.placeholderText(search, options));
    }

    function showNoResults() {
        showMessage(Search.noResultsText(search));
    }

    function schedule() {
        cancel();
        clear();
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(search).state.remove("error");

        if (!options.source) return;

        if (input.value.trim().length < options.minLength) {
            showPlaceholder();
            return;
        }

        timer = window.setTimeout(() => {
            timer = null;
            runSearch(input.value);
        }, options.debounce);
        ACTIVE_SEARCHES.add(search);
    }

    function select(index = activeIndex(), submit = options.submitOnSelect) {
        const item = items[index];
        if (!item || item.disabled) return null;

        input.value = item.value;
        cancel();
        clear();

        const { detail } = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(search, "pgs:search:select", { item, index, value: item.value, input });
        options.onSelect?.(detail);

        // the list was just closed on a choice: the focus coming back to the field must not reopen it
        // (onFocus would run the search again with searchOnFocus)
        refocusing = true;
        input.focus();
        refocusing = false;
        if (submit && typeof search.requestSubmit === "function") search.requestSubmit();
        return item;
    }

    function configure(nextOptions = {}) {
        options = Search.normalizeOptions(options, nextOptions);
        return api;
    }

    function onInput() {
        schedule();
    }

    function onFocus() {
        if (refocusing) return;
        if (items.length) Search.openSearch(search);
        else if (options.searchOnFocus) schedule();
    }

    // the keys of the open list are those of every listbox (arrows, Page Up and Page Down, Enter, Escape;
    // Home and End stay with the text of the field). Here only what is the search's own
    function onKeydown(event) {
        // the list closed: the arrow down looks again for what the field holds
        if (event.key === "ArrowDown" && !listbox.isOpen()) {
            schedule();
            return;
        }

        if (listbox.handleKey(event)) return;

        // Escape with the list closed still cancels a search on its way
        if (event.key === "Escape") {
            cancel();
            return;
        }

        // leaving the field: what is still pending must not open the list again behind the focus
        if (event.key === "Tab") {
            cancel();
            Search.closeSearch(search);
        }
    }

    function onSubmit() {
        cancel();
        Search.closeSearch(search);
    }

    function destroy() {
        // a stale instance (already replaced by a refresh) must not tear down the live one
        if (API.get(search) !== api) return;

        cancel();
        clear();
        listbox.destroy();
        // the box goes back as it was written, empty, so a new instance builds it again
        panel.replaceChildren();
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(panel).remove("listbox");
        eventController.abort();
        ACTIVE_SEARCHES.delete(search);
        API.delete(search);
    }

    const api = {
        element: search,
        input,
        // the list of the suggestions the JavaScript builds in the box (the listbox-list)
        list,
        // the search-suggestions box, which opens: the listbox
        panel,
        // the listbox controller of the list: open, close, the active option, the keys
        listbox,
        configure,
        setSource: source => configure({ source }),
        search: runSearch,
        open: () => Search.openSearch(search),
        close: () => Search.closeSearch(search),
        clear,
        cancel,
        select,
        // the options are the one thing a rebuild keeps: they were given by the code, not the markup
        refresh: () => {
            const live = API.get(search);
            if (live && live !== api) return live;

            const kept = options;
            destroy();
            return initializeSearch(search, kept);
        },
        destroy,
        items: () => [...items],
        isOpen: () => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(search).state.contains("open"),
        isLoading: () => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(search).state.contains("loading"),
        setActiveIndex,
    };

    input.addEventListener("input", onInput, { signal });
    input.addEventListener("focus", onFocus, { signal });
    input.addEventListener("keydown", onKeydown, { signal });
    search.addEventListener("submit", onSubmit, { signal });
    API.set(search, api);
    return api;
}

// a pointerdown outside an open search closes it, and cancels what it was still waiting for: a
// debounce or a request that finishes after the click would open the list again behind it
if (typeof document !== "undefined") {
    document.addEventListener("pointerdown", event => {
        ACTIVE_SEARCHES.forEach(search => {
            if (search.contains(event.target)) return;

            const instance = API.get(search);
            instance?.cancel();
            instance?.close();
            ACTIVE_SEARCHES.delete(search);
        });
    });
}

function PGS_search_init(root = document) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "search").forEach(search => initializeSearch(search));
}

_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_search_init);

function PGS_search_api(element) {
    return API.get(element);
}

const PGS_search = {
    init: PGS_search_init,
    api: PGS_search_api,
};


/***/ },

/***/ "./assets/javascript/components/_selectBox.js"
/*!****************************************************!*\
  !*** ./assets/javascript/components/_selectBox.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_selectBox: () => (/* binding */ PGS_selectBox)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _listbox_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_listbox.js */ "./assets/javascript/components/_listbox.js");



const API = new WeakMap();

// how long the letters typed one after the other still add up to one search
const TYPEAHEAD_RESET = 500;

//# BUILD
// a <select> written by the author, inside pgs="selectBox", gets a button and a list of its own that stand
// in for it on screen (the select-only combobox of the ARIA practices). A <select multiple> keeps the list
// open while its options are turned on and off, and the button lists the chosen ones. The select stays in
// the form and keeps the value: every choice is written on it and raises input and change, so the form,
// required, a reset and formValidate work as they do on any select. destroy() takes the generated
// button and list away and gives the select back
//
// Options, all off by default:
// - selectBoxSearch: a search field over the list filters the options (and the groups by their label)
// - selectBoxChips: on a multiple select, each chosen option is a chip with a button that takes it away
// - selectBoxCollapse: the optgroups open and close from their heading
// - selectBoxMax[n] (pgs-data): on a multiple select, at most n options can be chosen
function PGS_selectBox_build(root) {
    // the select is found by its token, never by its tag: a direct child marked select, which must be a
    // <select> (its options, its value and the form are what the select box stands in for)
    const select = Array.from(root.children).find(child => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(child).contains("select"));

    if (!select) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("selectBox.init", "the selectBox has no select as a direct child, <select pgs=\"select\">, so it was not initialized", root);
        return null;
    }
    if (select.tagName !== "SELECT") {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("selectBox.init", `the select of the selectBox is a <${select.tagName.toLowerCase()}>, not a <select>, so it was not initialized`, root);
        return null;
    }
    const multiple = select.multiple;
    const controller = new AbortController();
    const { signal } = controller;
    const listId = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("selectBox-list");

    //## options
    const searchable = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).option("selectBox").contains("selectBoxSearch");
    const collapsible = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).option("selectBox").contains("selectBoxCollapse");
    const withChips = multiple && (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).option("selectBox").contains("selectBoxChips");
    const maxValue = Number.parseInt((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).data.getValueBrackets("selectBoxMax"), 10);
    const max = multiple && maxValue > 0 ? maxValue : 0;
    const searchPlaceholder = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).data.getValueBrackets("selectBoxSearchPlaceholder") || "Search";
    const noResultsText = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).data.getValueBrackets("selectBoxNoResults") || "No results";
    const chipRemoveText = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).data.getValueBrackets("selectBoxChipRemove") || "Remove";

    if ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).option("selectBox").contains("selectBoxChips") && !multiple) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("selectBox.init", "selectBoxChips needs a <select multiple>, so it was left out", root);
    }
    if (maxValue > 0 && !multiple) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("selectBox.init", "selectBoxMax needs a <select multiple>, so it was left out", root);
    }

    //## generated markup
    const button = document.createElement("button");
    button.type = "button";
    button.id = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("selectBox-button");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(button).add("_selectBox-button");
    button.setAttribute("role", "combobox");
    button.setAttribute("aria-haspopup", "listbox");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", listId);

    const value = document.createElement("span");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(value).add("_selectBox-button-value");
    button.append(value);

    const list = document.createElement("ul");
    list.id = listId;
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(list).add("_selectBox-panel-list");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(list).add("listbox-list");
    list.setAttribute("role", "listbox");
    list.tabIndex = -1;
    if (multiple) list.setAttribute("aria-multiselectable", "true");

    // the panel is the box under the button that opens, the listbox (background, border, radius, padding): it
    // holds the list, which is only the options and scrolls, and with a search the field over the list and
    // the message shown when nothing matches
    const panel = document.createElement("div");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(panel).add("_selectBox-panel");
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(panel).add("listbox");

    let search = null;
    let searchField = null;
    let noResults = null;
    if (searchable) {
        // the field looks like the one of a search (pgs="search"): a pill with the magnifying glass before the input
        searchField = document.createElement("div");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(searchField).add("_selectBox-panel-search");

        search = document.createElement("input");
        search.type = "search";
        // a part of the select box, not an input with a box of its own: the field around it is the box
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(search).add("_selectBox-panel-search-input");
        searchField.append(search);
        search.placeholder = searchPlaceholder;
        search.setAttribute("aria-label", searchPlaceholder);
        search.setAttribute("aria-controls", listId);
        search.setAttribute("aria-autocomplete", "list");
        search.autocomplete = "off";
        search.spellcheck = false;

        noResults = document.createElement("p");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(noResults).add("_selectBox-panel-noResults");
        // drawn by listbox, as a message in place of the options
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(noResults).add("listbox-message");
        noResults.setAttribute("role", "status");
        noResults.textContent = noResultsText;
        noResults.hidden = true;

    }
    panel.append(...[searchField, list, noResults].filter(Boolean));

    // the chosen options of a selectBoxChips, before the button, each with its own button to take it away
    let chips = null;
    if (withChips) {
        chips = document.createElement("ul");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(chips).add("_selectBox-chips");
        chips.setAttribute("aria-live", "polite");
    }

    // the select is still the one the form reads, but no longer the one the reader uses. The author's
    // own tabindex is kept, so destroy() can give it back
    const authorTabindex = select.getAttribute("tabindex");
    select.setAttribute("aria-hidden", "true");
    select.tabIndex = -1;
    select.after(...[chips, button, panel].filter(Boolean));

    // the button and the list are named by the labels of the select, given an id when they have none
    const labelIds = Array.from(select.labels || []).map(label => {
        if (!label.id) label.id = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("selectBox-label");
        return label.id;
    });
    if (labelIds.length) {
        button.setAttribute("aria-labelledby", labelIds.join(" "));
        list.setAttribute("aria-labelledby", labelIds.join(" "));
    } else if (select.getAttribute("aria-label")) {
        button.setAttribute("aria-label", select.getAttribute("aria-label"));
        list.setAttribute("aria-label", select.getAttribute("aria-label"));
    }

    //## state
    let entries = [];
    let groups = [];
    // which groups are open, by their label, so a list written again keeps them as they were
    const groupOpen = new Map();
    let typed = "";
    let typedTimer = 0;

    const isOpen = () => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).state.contains("open");
    const entryOf = item => entries.find(entry => entry.item === item);
    const indexOf = item => entries.findIndex(entry => entry.item === item);
    const chosenOptions = () => Array.from(select.selectedOptions).filter(option => !(option.hidden && option.value === ""));
    const isFull = () => max > 0 && chosenOptions().length >= max;
    // an option the keys and the pointer can choose: not disabled, not cut by the limit, not filtered out.
    // An option of a closed group still is: reaching it opens its group
    const enabled = entry => Boolean(entry) && !entry.disabled && !entry.filtered && !(isFull() && !entry.option.selected);

    // the options of the select, optgroups included, written again as items of the list
    const render = () => {
        list.replaceChildren();
        entries = [];
        groups = [];

        const addOption = (option, group) => {
            if (option.hidden) return;

            const item = document.createElement("li");
            item.id = `${listId}-${entries.length}`;
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(item).add("listbox-list-option");
            item.setAttribute("role", "option");
            item.replaceChildren(...contentOf(option));

            const disabled = option.disabled || Boolean(group?.disabled);
            const entry = { option, item, disabled, group, text: _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.normalizeText(labelOf(option)), filtered: false };
            entries.push(entry);
            group?.entries.push(entry);
            list.append(item);
        };

        Array.from(select.children).forEach(child => {
            if (child.tagName === "OPTGROUP") {
                const header = document.createElement("li");
                (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).add("listbox-list-group");
                header.setAttribute("role", "presentation");
                header.textContent = child.label;
                list.append(header);

                const group = { header, label: child.label, text: _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.normalizeText(child.label), disabled: child.disabled, entries: [] };
                groups.push(group);
                Array.from(child.children).forEach(option => addOption(option, group));

                // a group opens the first time it is drawn when it holds a chosen option
                if (!groupOpen.has(group.label)) groupOpen.set(group.label, group.entries.some(entry => entry.option.selected));
            } else if (child.tagName === "OPTION") {
                addOption(child, null);
            }
        });

        filter();
        sync();
    };

    const labelOf = option => option.label || option.textContent;

    // an <option> holds text only: the parser drops any element written in it, but a <template> is kept, out
    // of the text of the option. What it holds (an icon of any pack, an svg, a badge) is drawn before the text,
    // in the item of the list and in the button, while the native select still shows the text alone
    const contentOf = (option) => {
        const text = document.createTextNode(labelOf(option).trim());
        const template = Array.from(option.children).find(child => child.tagName === "TEMPLATE");
        return template ? [template.content.cloneNode(true), text] : [text];
    };

    // what the search field holds hides the options that do not match, unless their group matches; a group
    // with nothing left hides its heading. Without a search, a closed group hides its options
    const filter = () => {
        const query = search ? _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.normalizeText(search.value) : "";

        entries.forEach(entry => {
            const groupMatches = query && entry.group && entry.group.text.includes(query);
            entry.filtered = Boolean(query) && !groupMatches && !entry.text.includes(query);
            const closed = collapsible && !query && entry.group && !groupOpen.get(entry.group.label);
            entry.item.hidden = entry.filtered || Boolean(closed);
        });

        groups.forEach(group => {
            group.header.hidden = !group.entries.some(entry => !entry.filtered);
            // listbox draws a heading with open or closed as one that opens and closes
            if (collapsible) {
                const open = Boolean(query) || Boolean(groupOpen.get(group.label));
                (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(group.header).state.toggle("open", open);
                (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(group.header).state.toggle("closed", !open);
            }
        });

        if (noResults) noResults.hidden = !query || entries.some(entry => !entry.filtered);
    };

    const toggleGroup = (group, open = !groupOpen.get(group.label)) => {
        groupOpen.set(group.label, open);
        filter();
    };

    // the button shows the option the select holds (the chosen ones, one after the other, on a multiple
    // select), and the list marks them. With nothing chosen, or a placeholder chosen, the button shows the
    // placeholder: the hidden option with an empty value. With chips, the chosen ones are the chips and the
    // button keeps the placeholder for when there are none
    const sync = () => {
        const chosen = chosenOptions();
        const placeholder = Array.from(select.options).find(option => option.hidden && option.value === "");
        const full = isFull();

        entries.forEach(entry => {
            entry.item.setAttribute("aria-selected", String(entry.option.selected));
            if (entry.disabled || (full && !entry.option.selected)) entry.item.setAttribute("aria-disabled", "true");
            else entry.item.removeAttribute("aria-disabled");
        });

        if (withChips) {
            value.textContent = chosen.length ? "" : (placeholder ? labelOf(placeholder) : "");
            chips.replaceChildren(...chosen.map(chipOf));
        } else if (multiple) {
            value.textContent = chosen.length ? chosen.map(labelOf).join(", ") : (placeholder ? labelOf(placeholder) : "");
        } else {
            value.replaceChildren(...(select.selectedOptions[0] ? contentOf(select.selectedOptions[0]) : []));
        }

        ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).state.toggle("empty", !chosen.length || (!multiple && chosen[0].value === ""));
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).state.toggle("full", full);
        button.disabled = select.disabled;
        if (search) search.disabled = select.disabled;
        if (select.disabled && isOpen()) close();
    };

    const chipOf = (option) => {
        const chip = document.createElement("li");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(chip).add("_selectBox-chips-item");

        const label = document.createElement("span");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(label).add("_selectBox-chips-item-label");
        label.replaceChildren(...contentOf(option));

        const remove = document.createElement("button");
        remove.type = "button";
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(remove).add("_selectBox-chips-item-remove");
        remove.setAttribute("aria-label", `${chipRemoveText} ${labelOf(option).trim()}`);
        remove.dataset.optionIndex = String(option.index);
        remove.disabled = select.disabled;

        chip.append(label, remove);
        return chip;
    };

    const selectedIndex = () => entries.findIndex(entry => entry.option.selected);

    //## open & close
    // the list behaves as every list of options does (listbox): it opens and closes, it is placed (below the
    // button, or above it without room below), the keys and the pointer move the active option and choose,
    // a pointer or the focus outside the box closes it. Here only what is the select box's own
    const listbox = _listbox_js__WEBPACK_IMPORTED_MODULE_1__.PGS_listbox.attach(list, {
        owner: root,
        floating: panel,
        controls: [button, search].filter(Boolean),
        // the options the keys and the pointer reach: those of a closed group too, which opens when reached
        isNavigable: item => enabled(entryOf(item)),
        onActive: (item) => {
            const entry = entryOf(item);
            if (collapsible && entry?.group && !groupOpen.get(entry.group.label)) toggleGroup(entry.group, true);
        },
        onChoose: item => choose(indexOf(item)),
        onClose: () => {
            // letters typed before closing do not carry over to the next search, nor does the search
            clearTimeout(typedTimer);
            typed = "";
            if (search) {
                const focusWasInside = document.activeElement === search;
                search.value = "";
                filter();
                // the field is hidden with the list: the focus it held goes back to the button
                if (focusWasInside) button.focus();
            }
        },
        onDismiss: (reason) => {
            if (reason === "escape") button.focus();
        },
    });

    const setActive = index => listbox.setActive(entries[index]?.item ?? null);
    const activeIndex = () => indexOf(listbox.active());
    const first = () => indexOf(listbox.first());
    const last = () => indexOf(listbox.last());

    const open = (index = selectedIndex()) => {
        if (select.disabled || isOpen()) return;

        listbox.open();
        setActive(enabled(entries[index]) ? index : first());
        // with a search the keys go to its field, which keeps the list working as the button did
        search?.focus({ preventScroll: true });
    };

    const close = () => listbox.close();

    const announce = (option) => {
        select.dispatchEvent(new Event("input", { bubbles: true }));
        select.dispatchEvent(new Event("change", { bubbles: true }));
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(root, "pgs:selectBox:change", {
            select,
            option,
            selected: option.selected,
            value: select.value,
            values: Array.from(select.selectedOptions).map(item => item.value),
        });
    };

    // writes the choice on the select, which raises input and change like a choice made on it. A single
    // select takes the option and closes; a multiple one turns the option on or off and stays open
    const choose = (index) => {
        const entry = entries[index];
        if (!enabled(entry)) return;

        if (multiple) {
            entry.option.selected = !entry.option.selected;
            announce(entry.option);
            sync();
            setActive(index);
            return;
        }

        if (select.selectedOptions[0] !== entry.option) {
            entry.option.selected = true;
            announce(entry.option);
        }

        sync();
        close();
        button.focus();
    };

    // letters typed in a row look for the option that starts with them; the same letter again goes to the
    // next option starting with it
    const typeahead = (char) => {
        clearTimeout(typedTimer);
        typedTimer = setTimeout(() => { typed = ""; }, TYPEAHEAD_RESET);

        typed = typed === char ? char : typed + char;
        const query = typed.toLocaleLowerCase();
        // a word being typed may still match the option it is on; a new letter looks past it
        const from = isOpen() ? activeIndex() : selectedIndex();
        const start = typed.length > 1 ? Math.max(0, from) : from + 1;
        const order = entries.map((entry, index) => (start + index) % entries.length);
        const found = order.find(index => enabled(entries[index]) && entries[index].item.textContent.trim().toLocaleLowerCase().startsWith(query));

        if (found === undefined) return;
        if (!isOpen()) open(found);
        else setActive(found);
    };

    // the keys of an open list: listbox takes those of every list (arrows, Page Up and Page Down, Home and
    // End, Enter, Escape); here those of a select: Alt+Up, the space, Tab and the letters
    const onOpenKeys = (event, inSearch) => {
        if (listbox.handleKey(event)) return;

        const { key, altKey } = event;
        const printable = key.length === 1 && !event.ctrlKey && !event.metaKey && !altKey;

        switch (key) {
            case "ArrowUp":
            case "ArrowDown":
                // Alt+Up closes the list, choosing the active option on a single select
                if (key === "ArrowUp" && altKey) {
                    event.preventDefault();
                    if (multiple) close();
                    else choose(activeIndex());
                }
                break;
            case " ":
                if (inSearch) break;
                event.preventDefault();
                // a space in the middle of a word being typed is part of it
                if (typed) typeahead(key);
                else choose(activeIndex());
                break;
            case "Tab":
                // the focus moves on with the active option chosen, as on a native select; a multiple
                // select only closes, its choices are the ones already turned on
                if (multiple) close();
                else choose(activeIndex());
                break;
            default:
                if (printable && !inSearch) typeahead(key);
        }
    };

    //## events
    button.addEventListener("click", (event) => {
        // a click raised by Enter or Space is already handled by the keydown below
        if (event.detail === 0) return;
        isOpen() ? close() : open();
    }, { signal });

    button.addEventListener("keydown", (event) => {
        const { key, altKey } = event;
        const printable = key.length === 1 && !event.ctrlKey && !event.metaKey && !altKey;

        if (isOpen()) {
            onOpenKeys(event, false);
            return;
        }

        if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
            event.preventDefault();
            open();
        } else if (key === "Home") {
            event.preventDefault();
            open(first());
        } else if (key === "End") {
            event.preventDefault();
            open(last());
        } else if (printable && search) {
            // a letter typed on the closed button opens the list and starts the search with it
            event.preventDefault();
            open();
            search.value = key;
            filter();
            setActive(first());
        } else if (printable) {
            typeahead(key);
        }
    }, { signal });

    if (search) {
        search.addEventListener("keydown", event => onOpenKeys(event, true), { signal });
        search.addEventListener("input", () => {
            filter();
            setActive(first());
        }, { signal });
    }

    // the heading of a group that opens and closes (the options are listbox's: a click on one chooses it)
    list.addEventListener("click", (event) => {
        const group = groups.find(candidate => candidate.header === event.target.closest("li"));
        if (group && collapsible && !(search && search.value)) toggleGroup(group);
    }, { signal });

    // a chip takes its option away with its button; a click elsewhere on the chips opens the list
    chips?.addEventListener("click", (event) => {
        const remove = event.target.closest('[pgs~="_selectBox-chips-item-remove"]');
        if (!remove) {
            if (!isOpen()) open();
            return;
        }
        const option = select.options[Number(remove.dataset.optionIndex)];
        if (!option || select.disabled) return;
        option.selected = false;
        announce(option);
        sync();
        // the chip and its button are gone: the focus goes back to the field
        if (!isOpen()) button.focus();
    }, { signal });

    // a click on a label of the select, or the focus a script gives it (formValidate on an invalid field),
    // reaches the button instead
    Array.from(select.labels || []).forEach(label => label.addEventListener("click", (event) => {
        if (root.contains(event.target)) return;
        event.preventDefault();
        button.focus();
    }, { signal }));
    select.addEventListener("focus", () => button.focus(), { signal });

    // a value written on the select by a script raises change only when the script raises it; a reset puts
    // the value back after its own event, so the select is read once it has settled
    select.addEventListener("change", sync, { signal });
    select.form?.addEventListener("reset", () => setTimeout(sync), { signal });

    // options added, removed or changed later (a list filled by a script) are written again
    const observer = new MutationObserver(render);
    observer.observe(select, { childList: true, subtree: true, attributes: true, characterData: true });

    render();

    //## API
    const destroy = () => {
        if (API.get(root) !== api) return;

        controller.abort();
        observer.disconnect();
        listbox.destroy();
        clearTimeout(typedTimer);
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).state.remove("empty");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).state.remove("full");
        button.remove();
        panel.remove();
        chips?.remove();
        select.removeAttribute("aria-hidden");
        if (authorTabindex === null) select.removeAttribute("tabindex");
        else select.setAttribute("tabindex", authorTabindex);
        API.delete(root);
    };

    const api = {
        element: root,
        select,
        button,
        list,
        // the box the list lies in, which opens: the listbox
        panel,
        search,
        // the listbox controller of the list: open, close, the active option, the keys
        listbox,
        open: () => open(),
        close,
        toggle: () => (isOpen() ? close() : open()),
        isOpen,
        // for a value or options a script wrote without raising change
        update: render,
        destroy,
        refresh: () => {
            const live = API.get(root);
            if (live && live !== api) return live;
            destroy();
            return PGS_selectBox_build(root) ?? undefined;
        },
    };
    API.set(root, api);

    return api;
}

//# INIT
function PGS_selectBox_init(root = document) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "selectBox").forEach((selectBox) => {
        if (API.has(selectBox)) return;

        PGS_selectBox_build(selectBox);
    });
}

_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_selectBox_init);

//# API
function PGS_selectBox_api(selector) {
    return API.get(selector);
}

const PGS_selectBox = {
    init: PGS_selectBox_init,
    api: PGS_selectBox_api,
};


/***/ },

/***/ "./assets/javascript/components/_slides.js"
/*!*************************************************!*\
  !*** ./assets/javascript/components/_slides.js ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_slides: () => (/* binding */ PGS_slides)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


const API = new WeakMap();

// a slide is in view from this share of it showing; the observer reports every percent so the
// same pass also feeds the scale animation
const VIEW_RATIO = 0.97;
const THRESHOLDS = Array.from({ length: 101 }, (_, i) => i / 100); // 0%,1%,2%...100%
const SCROLL_BEHAVIOR = "smooth";

class PGS_Slides {
    //## CONSTRUCTOR
    constructor({ element } = {}) {
        this.element = element;
        this.container = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(this.element).querySelector("slides-container");
    }
    
    //## CREATE BUTTON
    #createButtonsAndDots() {
        const EL = this.element;

        //## BUTTONS
        // a hand-written button keeps the bare name; a generated one gets the underscore, so
        // the check below has to look for either. The ones that are generated go in one wrapper, so the
        // stylesheet places a pair and not two loose buttons: it is made the first time one is needed, and
        // found again after a destroy() and a new init()
        const needsPrev = !(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(EL).querySelector(['slides-prev', '_slides-arrows-prev']);
        const needsNext = !(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(EL).querySelector(['slides-next', '_slides-arrows-next']);

        if (needsPrev || needsNext) {
            let arrows = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(EL).querySelector('_slides-arrows');
            if (!arrows) {
                EL.insertAdjacentHTML("afterbegin", `<div pgs="_slides-arrows"></div>`);
                arrows = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(EL).querySelector('_slides-arrows');
            }
            if (needsPrev) {
                arrows.insertAdjacentHTML("afterbegin", `<button pgs="_slides-arrows-prev button['btnIconOnly' 'btnMini']" type="button" aria-label="Previous slide"> <i pgs="icon['icon-chevronDown'] rotate['rot90']"></i></button>`);
            }
            if (needsNext) {
                arrows.insertAdjacentHTML("beforeend", `<button pgs="_slides-arrows-next button['btnIconOnly' 'btnMini']" type="button" aria-label="Next slide"> <i pgs="icon['icon-chevronDown'] rotate['rot270']"></i></button>`);
            }
        }

        //## DOTS
        // slidesNotDots: no row is built at all, nothing is hidden. One written by hand is the author's and is
        // wired as usual: writing both is a contradiction that stays visible instead of being resolved in silence
        if (!(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(EL).querySelector(['slides-dots', '_slides-dots']) && !(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(EL).option("slides").contains("slidesNotDots")) {
            EL.insertAdjacentHTML("beforeend", `<div pgs="_slides-dots"></div>`);
        }

        const dotsContainer = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(EL).querySelector(['slides-dots', '_slides-dots']);
        if (!dotsContainer) return;

        while (dotsContainer.children.length < this.container.children.length) {
            dotsContainer.insertAdjacentHTML("beforeend", `<button pgs="_slides-dots-dot" type="button"></button>`);
        }
        while (dotsContainer.children.length > this.container.children.length) {
            dotsContainer.lastElementChild.remove();
        }
        // the token goes on every child, not only the ones built here: a dots container written
        // by hand is filled and labeled the same way, and the stylesheet has one thing to look for
        Array.from(dotsContainer.children).forEach((dot, index) => {
            ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dot).add("_slides-dots-dot");
            dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
        });
    }

    //## SLIDE THE ARROWS MOVE FROM
    // slidesSingleScroll starts from the middle one in view, the one the snap is resting on: from the
    // first, with three slides showing, the next sibling is already centered and nothing scrolls
    #currentSlide(towardsEnd) {
        // arrow function: a declared one would have its own this and throw here
        const nearestSlide = () => {
            const box = this.container.getBoundingClientRect();
            const middle = (box.left + box.right) / 2;

            return Array.from(this.container.children).reduce((nearest, slide) => {
                const slideBox = slide.getBoundingClientRect();
                const distance = Math.abs((slideBox.left + slideBox.right) / 2 - middle);
                return !nearest || distance < nearest.distance ? { slide, distance } : nearest;
            }, null)?.slide;
        };

        const currents = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(this.container).state.querySelectorAll("view");
        if (!currents.length) return nearestSlide();

        // the middle of an even number of slides falls between two of them, so each arrow takes
        // the one on its own side: rounded down going forward, up going back, so the two
        // arrows do not start from the same slide
        if ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(this.element).option("slides").contains('slidesSingleScroll')) {
            const middle = (currents.length - 1) / 2;
            return currents[towardsEnd ? Math.floor(middle) : Math.ceil(middle)];
        }

        return towardsEnd ? currents[currents.length - 1] : currents[0];
    }

    //## GO TO A SLIDE
    // the two ends run the scroll out instead of centering, so the margin they carry is scrolled
    // through and the card lines up with the page content
    #goToSlide(slide) {
        if (!slide) return;

        const all = this.container.children;
        const behavior = SCROLL_BEHAVIOR;

        //## FIRST SLIDE
        if (slide === all[0]) this.container.scrollTo({ left: 0, behavior });
        //## LAST SLIDE
        else if (slide === all[all.length - 1]) this.container.scrollTo({ left: this.container.scrollWidth, behavior });
        //## SLIDE
        // the centering is measured and applied to the track alone. scrollIntoView would do the
        // same arithmetic, but by definition it walks up every scrollable ancestor and leaves
        // each one to the engine's reading of block: "nearest" — which is why Safari answers an
        // arrow by scrolling the page vertically as well. A horizontal carousel needs nothing
        // above the track to move, so nothing above the track is asked to
        else {
            const trackBox = this.container.getBoundingClientRect();
            const slideBox = slide.getBoundingClientRect();
            const distanceFromCenter = (slideBox.left + slideBox.width / 2) - (trackBox.left + trackBox.width / 2);
            this.container.scrollTo({ left: this.container.scrollLeft + distanceFromCenter, behavior });
        }

        // the focus follows the slide only when it was already in the track: an arrow or a dot that was
        // used keeps it, so pressing it again with the keyboard goes on from where it is
        if (this.container.contains(document.activeElement)) slide.focus({ preventScroll: true });
    }

    //## LOOP
    #isLoop() {
        return (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(this.element).option("slides").contains('slidesLoop');
    }

    //## PREV
    // no slide left to move to, but the scroll has not run out: the edge slide is showing with
    // its margin still to come, so the arrow finishes the scroll instead of doing nothing.
    // slidesLoop replaces that fallback with the last slide instead of staying put
    #prevSlide() {
        const all = this.container.children;
        const previous = this.#currentSlide(false)?.previousElementSibling;
        this.#goToSlide(previous ?? (this.#isLoop() ? all[all.length - 1] : all[0]));
    }

    //## NEXT
    #nextSlide() {
        const all = this.container.children;
        const next = this.#currentSlide(true)?.nextElementSibling;
        this.#goToSlide(next ?? (this.#isLoop() ? all[0] : all[all.length - 1]));
    }

    //## GO TO NUMBER SLIDE
    #goToNumberSlide(index) {
        this.#goToSlide(this.container.children[index]);
    }

    //## CALLBACK
    #callback(allLi, container, prevButton, nextButton, dots) {
        allLi.forEach(LI => {
            // visiblePercent only feeds the scale animation; a slide is in view from VIEW_RATIO
            const visiblePercent = 0.9 + LI.intersectionRatio * 0.1;
            const isView = LI.intersectionRatio >= VIEW_RATIO;

            //## SCROLL ANIMATION
            if (LI.target.firstElementChild) {
                LI.target.firstElementChild.style.setProperty('--_slides-visiblePercent', `${visiblePercent}`);
            };

            //## VIEW
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(LI.target).state.toggle("view", isView);
        });

        //## ACTIVE DOT
        // read once, after every entry of this batch has set its own view state
        const slides = Array.from(container.children);
        dots.forEach((btn, i) => {
            const isActive = slides[i] ? (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(slides[i]).state.contains("view") : false;
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(btn).state.toggle("active", isActive);
            btn.setAttribute('aria-current', isActive ? 'true' : 'false');
        });

        this.#updateArrows(prevButton, nextButton);
    }

    //## ARROWS STATE
    // an arrow goes off only at the end of the scroll, not as soon as the edge slide is in view:
    // that slide carries a margin, so it can be entirely on screen with a stretch still to run,
    // and the arrow is what runs it. slidesLoop wraps around instead, so neither arrow ever
    // goes off
    #updateArrows(prevButton, nextButton) {
        const loop = this.#isLoop();
        const atStart = !loop && this.container.scrollLeft <= 1;
        const atEnd = !loop && this.container.scrollLeft >= this.container.scrollWidth - this.container.clientWidth - 1;

        nextButton.disabled = atEnd;
        prevButton.disabled = atStart;
        nextButton.setAttribute('aria-disabled', String(atEnd));
        prevButton.setAttribute('aria-disabled', String(atStart));
    }

    //# EXECUTE
    // builds the instance of this element and returns its API, or null when the markup cannot be initialized
    execute() {
        const slides = this.element;
        if (!this.container) {
            _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("slides.init", "the slides has no slides-container, so it was not initialized", slides);
            return null;
        }
        const eventController = new AbortController();
        const { signal } = eventController;

        //## elements
        this.#createButtonsAndDots();
        const prevButton = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(slides).querySelector(['slides-prev', '_slides-arrows-prev']);
        const nextButton = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(slides).querySelector(['slides-next', '_slides-arrows-next']);
        // none with slidesNotDots (the module builds no row): the arrows and the observer need no dots
        const dotsContainer = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(slides).querySelector(['slides-dots', '_slides-dots']);
        const dots = dotsContainer ? Array.from(dotsContainer.children) : [];

        //## Listener: DOT, PREV, NEXT
        dots.forEach((dot, index) => dot.addEventListener("click", () => this.#goToNumberSlide(index), { signal }));
        prevButton.addEventListener("click", () => this.#prevSlide(), { passive: true, signal });
        nextButton.addEventListener("click", () => this.#nextSlide(), { passive: true, signal });

        // the observer answers what is visible, not where the scroll is: the last stretch can
        // settle with no threshold left to cross, so the arrows are refreshed on scroll too
        const updateArrowsOnScroll = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.rafThrottle(() => this.#updateArrows(prevButton, nextButton));
        this.container.addEventListener("scroll", updateArrowsOnScroll, { passive: true, signal });
        this.#updateArrows(prevButton, nextButton);

        //## observer
        const observer = new IntersectionObserver(
            (allLi) => this.#callback(allLi, this.container, prevButton, nextButton, dots),
            { root: this.container, threshold: THRESHOLDS, rootMargin: "0px" }
        );
        Array.from(this.container.children).forEach(allLi => observer.observe(allLi));

        //## HEIGHT
        // the track's height published on the root as --_slides-height, so the CSS can place
        // something against the slides themselves rather than against the whole component: the
        // arrows sit at half of it, and stay centered on the slides whatever else the root holds.
        // Measured rather than computed because the height comes from the tallest slide, which
        // only the layout knows — through a rAF, like the header does, so a write never lands
        // inside the callback that observed it
        const publishHeight = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.rafThrottle(() => {
            this.element.style.setProperty("--_slides-height", `${this.container.offsetHeight}px`);
        });
        const heightObserver = new ResizeObserver(publishHeight);
        heightObserver.observe(this.container);

        const destroy = () => {
            if (API.get(this.element) !== api) return;
            eventController.abort();
            observer.disconnect();
            heightObserver.disconnect();
            updateArrowsOnScroll.cancel();
            publishHeight.cancel();
            API.delete(this.element);
        };

        //## API
        const api = {
            element: this.element,
            container: this.container,
            prev: () => this.#prevSlide(),
            next: () => this.#nextSlide(),
            goTo: (index) => {
                const total = this.container.children.length;
                if (!Number.isInteger(index) || index < 0 || index >= total) {
                    throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("slides.goTo", `index must be an integer from 0 to ${total - 1}, got ${index}`);
                }
                this.#goToNumberSlide(index);
            },
            getCurrentIndexes: () => Array.from(this.container.children).map((el, i) => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(el).state.contains("view") ? i : -1).filter(i => i !== -1),
            getCurrentElements: () => Array.from(this.container.children).filter(el => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(el).state.contains("view")),
            getTotal: () => this.container.children.length,
            // same reading as the arrows: the end of the scroll, not the edge slide being in view
            isAtStart: () => this.container.scrollLeft <= 1,
            isAtEnd: () => this.container.scrollLeft >= this.container.scrollWidth - this.container.clientWidth - 1,
            destroy,
            refresh: () => {
                const live = API.get(this.element);
                if (live && live !== api) return live;
                destroy();
                return new PGS_Slides({ element: this.element }).execute() ?? undefined;
            },
        };
        API.set(this.element, api);
        return api;
    }
}

//# INIT
function PGS_slides_init(root = document) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "slides").forEach(element => {
        if (API.has(element)) return;

        new PGS_Slides({ element }).execute();
    });
}

_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_slides_init);

//# API
function PGS_slides_api(element) {
    return API.get(element);
}

const PGS_slides = {
    init: PGS_slides_init,
    api: PGS_slides_api
};


/***/ },

/***/ "./assets/javascript/components/_stepTabs.js"
/*!***************************************************!*\
  !*** ./assets/javascript/components/_stepTabs.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_stepTabs: () => (/* binding */ PGS_stepTabs)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


const API = new WeakMap();

//# BUILD
// builds the instance of one wizard and returns its API, or null when its markup cannot be initialized
function PGS_stepTabs_build(tabsWizard) {
    //# SELECTOR
    const tabsContainer = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(tabsWizard).querySelector("stepTabs-container");
    if (!tabsContainer) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("stepTabs.init", "the wizard has no stepTabs-container, so it was not initialized", tabsWizard);
        return null;
    }

    const allTab = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChildren(tabsContainer, "stepTabs-container-tab");
    if (allTab.length === 0) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("stepTabs.init", "stepTabs-container has no stepTabs-container-tab, so the wizard was not initialized", tabsWizard);
        return null;
    }

    const prev = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(tabsWizard).querySelector("stepTabs-prev");
    const next = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(tabsWizard).querySelector("stepTabs-next");
    const restart = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(tabsWizard).querySelector("stepTabs-restart");
    const dots = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(tabsWizard).querySelector("stepTabs-dots");

    //# SETTING
    const total = allTab.length;
    const defaultTabLocked = allTab.filter(tab => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(tab).state.contains("locked"));
    let current = 0;
    const eventController = new AbortController();
    const { signal } = eventController;

    // a step takes the focus when the wizard moves to it, which a section only can with a tabindex: -1 keeps
    // it out of the Tab order. One the author wrote stays; the ones added here go again with destroy()
    const addedTabindex = allTab.filter(tab => !tab.hasAttribute("tabindex"));
    addedTabindex.forEach(tab => tab.setAttribute("tabindex", "-1"));

    //## CREATE DOTS
    const tabDots = [];
    if (dots) {
        dots.innerHTML = "";
        // the row is a group of controls: with an aria-label on the container (the reference
        // writes one) and no role of its own, it is announced as that group instead of as an
        // unnamed generic element
        if (dots.hasAttribute("aria-label") && !dots.hasAttribute("role")) dots.setAttribute("role", "group");

        allTab.forEach((tab, index) => {
            const authoredIcon = ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(tab).data.getValueBrackets("stepTabsIcon") || "").trim();
            const dot = document.createElement("button");
            dot.type = "button";
            // an icon-only button has no name of its own: the step's title when the step has one
            // (its aria-label, else its first heading), "Step N" otherwise
            const title = (tab.getAttribute("aria-label") || tab.querySelector("h1, h2, h3, h4, h5, h6")?.textContent || "").trim();
            dot.setAttribute("aria-label", title ? `Step ${index + 1}: ${title}` : `Step ${index + 1}`);
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dot).add("_stepTabs-dots-dot");
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dot).add("button").option("button").add("btnIconOnly", "btnNotHover");
            // stepTabsIcon takes three shapes, told apart by how the value opens. Markup, from a
            // "<", is instantiated as written: that is what puts every icon set in reach,
            // including the ones a class list cannot describe because they want their name as
            // text content or an attribute of their own. An "icon-" prefix is a built-in
            // glyph. Anything else is classes for whatever set the page loaded
            if (authoredIcon.startsWith("<")) {
                // a template rather than innerHTML on the dot: template content stays inert
                // while it parses, so nothing in the author's markup runs or loads until the
                // clone is in the document
                const authoredMarkup = document.createElement("template");
                authoredMarkup.innerHTML = authoredIcon;
                dot.replaceChildren(authoredMarkup.content.cloneNode(true));
            } else {
                const dotIcon = document.createElement("i");

                if (!authoredIcon || authoredIcon.startsWith("icon-")) {
                    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dotIcon).add("icon").option("icon").add(authoredIcon || "icon-circle");
                } else {
                    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dotIcon).add("icon");
                    // the list goes through untouched, whatever set it belongs to
                    dotIcon.className = authoredIcon;
                }

                dot.replaceChildren(dotIcon);
            }

            dot.addEventListener("click", () => {
                if ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dot).state.contains("completed")) {
                    goTo(index, true);
                }
            }, { signal });

            dots.appendChild(dot);
            tabDots.push(dot);
        });
    }

    //## DOTS
    function updateDots() {
        tabDots.forEach((dot, i) => {
            ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dot).state.toggle("active", i === current);
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(dot).state.toggle("completed", i < current);
            // the dot of the current step is announced as such, as the dot of a slide in view is
            if (i === current) dot.setAttribute("aria-current", "step");
            else dot.removeAttribute("aria-current");
        });
    }

    //## CONTROLS
    function updateControls() {
        const tab = allTab[current];
        if (prev) prev.disabled = current === 0;
        if (next) next.disabled = current === total - 1 || (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(tab).state.contains("locked");
    }

    //## Step
    function goTo(index, scroll = true) {
        current = Math.min(Math.max(index, 0), total - 1);
        const tab = allTab[current];

        allTab.forEach((item, i) => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(item).state.toggle("active", i === current));
        updateControls();
        updateDots();

        if (scroll && !tabsWizard.closest("dialog")) {
            // the smooth scroll below brings the wizard into view: a focus that scrolled too would jump there first
            tab.focus({ preventScroll: true });
            tabsWizard.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(tabsWizard, "pgs:stepTabs:change", { current, total });
    }

    //## restart
    // the locks go back first, so the controls goTo redraws already see them
    // a lock taken off by the markup's own state or added with toggleLock on another step goes
    // back to exactly what the markup declared when the wizard was built
    function restartTab() {
        allTab.forEach(tab => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(tab).state.toggle("locked", defaultTabLocked.includes(tab)));
        goTo(0);
    }

    //# tab-locked
    // a lock taken off or put on by hand, outside toggleLock, still has to reach the next button
    const observer = new MutationObserver(() => updateControls());
    allTab.forEach(tabEl => observer.observe(tabEl, { attributes: true, attributeFilter: ["pgs-state"] }));

    // click on next/previous
    prev?.addEventListener("click", () => goTo(current - 1), { signal });
    next?.addEventListener("click", () => {
        updateControls();
        if (next.disabled) return;
        goTo(current + 1);
    }, { signal });
    restart?.addEventListener("click", () => restartTab(), { capture: true, signal });

    const destroy = () => {
        if (API.get(tabsWizard) !== api) return;
        eventController.abort();
        observer.disconnect();
        addedTabindex.forEach(tab => tab.removeAttribute("tabindex"));
        API.delete(tabsWizard);
    };

    //## API
    const api = {
        element: tabsWizard,
        container: tabsContainer,
        restart: restartTab,
        goTo: (index, scroll = true) => {
            if (!Number.isInteger(index) || index < 0 || index >= total) {
                throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("stepTabs.goTo", `index must be an integer from 0 to ${total - 1}, got ${index}`);
            }
            goTo(index, scroll);
        },
        // at either end there is nowhere to go: the index does not change, so nothing is dispatched
        // like the next button: a locked step holds it too
        next: () => { if (current < total - 1 && !(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(allTab[current]).state.contains("locked")) goTo(current + 1); },
        prev: () => { if (current > 0) goTo(current - 1); },
        toggleLock: (step, lock = true) => {
            if (!Number.isInteger(step) || step < 0 || step >= total) {
                throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("stepTabs.toggleLock", `step must be an integer from 0 to ${total - 1}, got ${step}`);
            }
            ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(allTab[step]).state.toggle("locked", lock);
            updateControls();
        },
        destroy,
        refresh: () => {
            const live = API.get(tabsWizard);
            if (live && live !== api) return live;
            destroy();
            return PGS_stepTabs_build(tabsWizard) ?? undefined;
        },
        getCurrent: () => current,
        getState: () => ({ current, total }),
    };
    API.set(tabsWizard, api);

    //# INIT
    // after the API is stored, so a pgs:stepTabs:change listener can already reach the instance
    goTo(0, false);

    return api;
}

function PGS_stepTabs_init(root = document) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "stepTabs").forEach(tabsWizard => {
        if (API.has(tabsWizard)) return;

        PGS_stepTabs_build(tabsWizard);
    });
}

_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_stepTabs_init);

function PGS_stepTabs_api(selector) {
    return API.get(selector);
}

const PGS_stepTabs = {
    init: PGS_stepTabs_init,
    api: PGS_stepTabs_api
};


/***/ },

/***/ "./assets/javascript/components/_summary.js"
/*!**************************************************!*\
  !*** ./assets/javascript/components/_summary.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_summary: () => (/* binding */ PGS_summary)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


//# SUMMARY
const API = new WeakMap();
const MESSAGE_DEFAULTS = {
    showLess: "Show less",
    showMore: "Show more"
};

// the keys of the message option passed to init(), and the pgs-data key each one is written under
const MESSAGE_DATA_KEYS = {
    showLess: "summaryShowLess",
    showMore: "summaryShowMore"
};

function getLineHeight(element) {
    const style = window.getComputedStyle(element);
    const lineHeight = parseFloat(style.lineHeight);
    if (Number.isFinite(lineHeight)) return lineHeight;

    const fontSize = parseFloat(style.fontSize);
    return Number.isFinite(fontSize) ? fontSize * 1.2 : 0;
}

function validateMessages(value) {
    if (value === undefined) return;
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("summary.init", "message must be an object");
    }

    Object.entries(value).forEach(([key, message]) => {
        if (!(key in MESSAGE_DEFAULTS)) {
            throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("summary.init", `unknown message option: ${key}`);
        }
        if (message !== undefined && typeof message !== "string") {
            throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("summary.init", `message option ${key} must be a string`);
        }
    });
}

function getInitialMessages(value = {}) {
    validateMessages(value);

    return {
        ...MESSAGE_DEFAULTS,
        ...Object.fromEntries(
            Object.entries(value).filter(([, message]) => message !== undefined)
        )
    };
}

function initializeMessages(summary, messages) {
    const summaryData = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(summary).data;
    Object.entries(messages).forEach(([key, message]) => {
        const dataKey = MESSAGE_DATA_KEYS[key];
        if (summaryData.getValueBrackets(dataKey) === undefined) summaryData.setValueBrackets(dataKey, message);
    });
}

function initializeSummary(summary, initialMessages) {
    if (API.has(summary)) return;

    const content = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(summary, "summary-content");
    const button = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(summary, "summary-button");
    if (!content || !button) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("summary.init", "a summary needs a direct summary-content and a direct summary-button child, skipped", summary);
        return;
    }

    const controller = new AbortController();
    const { signal } = controller;

    initializeMessages(summary, initialMessages);

    if (!content.id) content.id = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("summary-content");

    // .type reads "submit" on a button with no type, so only the attribute tells it was left out
    if (button.matches("button") && !button.hasAttribute("type")) button.type = "button";
    button.setAttribute("aria-controls", content.id);

    function isOpen() {
        return (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(summary).state.contains("open");
    }

    // --summary-lines is the author's setting, read here and never written
    function getCollapsedHeight() {
        const lines = parseFloat(window.getComputedStyle(content).getPropertyValue("--summary-lines"));
        return getLineHeight(content) * (Number.isFinite(lines) && lines > 0 ? lines : 3);
    }

    function isOverflowing() {
        return content.scrollHeight > Math.ceil(getCollapsedHeight()) + 1;
    }

    function setExpanded(expanded) {
        const overflow = isOverflowing();

        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(summary).state.toggle("overflow", overflow);
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(summary).state.toggle("open", expanded && overflow);

        button.hidden = !overflow;
        button.setAttribute("aria-hidden", String(!overflow));
        button.setAttribute("aria-expanded", String(expanded && overflow));
        button.textContent = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(summary).data.getValueBrackets(
            expanded && overflow ? "summaryShowLess" : "summaryShowMore"
        );

        const nextHeight = expanded && overflow ? content.scrollHeight : getCollapsedHeight();
        content.style.setProperty("--_summary-content-height", `${nextHeight}px`);
    }

    // measures the content again, keeping it open or closed as it was
    function measure() {
        const wasOpen = isOpen();
        content.style.setProperty("--_summary-content-height", "none");
        setExpanded(wasOpen);
    }

    function toggle() {
        setExpanded(!isOpen());
    }

    button.addEventListener("click", toggle, { signal });

    // a window resize is not the only way content's real size changes: a summary
    // initialized while its own tab/panel is hidden measures a scrollHeight of 0, so it
    // has to redo that measurement once the element actually gets a layout box. A
    // ResizeObserver catches both, throttled to a single pending frame so measure()'s own
    // max-height write doesn't feed back into itself
    let rafId = 0;
    let firstFrameId = 0;
    const resizeObserver = new ResizeObserver(() => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
            rafId = 0;
            measure();
        });
    });
    resizeObserver.observe(content);

    measure();
    firstFrameId = requestAnimationFrame(measure);

    function destroy() {
        // a stale instance (already replaced by a refresh) must not tear down the live one
        if (API.get(summary) !== api) return;

        controller.abort();
        resizeObserver.disconnect();
        cancelAnimationFrame(rafId);
        cancelAnimationFrame(firstFrameId);
        API.delete(summary);
    }

    const api = {
        element: summary,
        content,
        button,
        open: () => setExpanded(true),
        close: () => setExpanded(false),
        toggle,
        destroy,
        refresh: () => {
            const live = API.get(summary);
            if (live && live !== api) return live;
            destroy();
            initializeSummary(summary, getInitialMessages());
            return API.get(summary);
        },
        isOpen,
    };
    API.set(summary, api);
}

function PGS_summary_init(root = document, options = {}) {
    if (!options || typeof options !== "object" || Array.isArray(options)) {
        throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("summary.init", "options must be an object");
    }

    const initialMessages = getInitialMessages(options.message);

    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "summary").forEach(summary => initializeSummary(summary, initialMessages));
}

//# INIT
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_summary_init);

//# API
function PGS_summary_api(selector) {
    return API.get(selector);
}

const PGS_summary = {
    init: PGS_summary_init,
    api: PGS_summary_api
};


/***/ },

/***/ "./assets/javascript/components/_tabs.js"
/*!***********************************************!*\
  !*** ./assets/javascript/components/_tabs.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_tabs: () => (/* binding */ PGS_tabs)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


const API = new WeakMap();

// the tab buttons whose id the module generated: an id the author wrote is what reaches the URL, and
// a refresh has to keep telling the two apart
const GENERATED_IDS = new WeakSet();

function initializeTabs(tabs) {
    if (API.has(tabs)) return;

    const list = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(tabs, "tabs-list");
    const panels = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChild(tabs, "tabs-panels");
    if (!list || !panels) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("tabs.init", "tabs needs a direct tabs-list and a direct tabs-panels child, skipped", tabs);
        return;
    }

    const buttons = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChildren(list, "tabs-list-tab");
    const panelItems = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.directChildren(panels, "tabs-panels-content");
    if (!buttons.length || buttons.length !== panelItems.length) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn("tabs.init", `tabs needs as many tabs-panels-content as tabs-list-tab, and at least one (found ${buttons.length} tabs and ${panelItems.length} panels), skipped`, tabs);
        return;
    }

    const controller = new AbortController();
    const { signal } = controller;

    // ids generated as tabs-list-tab-N-M and tabs-panels-content-N-M: N counts the tabs sets, M the tab
    const buttonIdBase = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("tabs-list-tab");
    const panelIdBase = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.uniqueId("tabs-panels-content");
    list.setAttribute("role", "tablist");

    //## HISTORY
    // the parameter is named by the option, so two history-backed sets on one page do not
    // write over each other. A tab is addressed by its own id when the author gave it one,
    // and by its 1-based position otherwise, which is what keeps a shared link readable
    // without asking for ids that the markup does not need
    // tabsHistory lives only in pgs-data and .data has no contains(), so presence (with or
    // without its own payload) is checked directly against the raw attribute value
    const rawData = ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(tabs).data.value || "").split(/\s+/).filter(Boolean);
    const hasHistory = rawData.some(token => token === "tabsHistory" || token.startsWith("tabsHistory["));
    const historyKey = hasHistory
        ? ((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(tabs).data.getValueBrackets("tabsHistory") || "tab")
        : null;

    // read before the loop below fills in the generated ids, so what reaches the URL is the
    // author's own name for the tab or nothing at all — never tabs-list-tab-1-2
    const authoredIds = buttons.map(button => (button.id && !GENERATED_IDS.has(button) ? button.id : ""));

    function indexFromHistory() {
        if (!historyKey) return -1;
        const value = new URLSearchParams(window.location.search).get(historyKey);
        if (!value) return -1;

        const byId = authoredIds.indexOf(value);
        if (byId !== -1) return byId;

        const position = Number(value);
        return Number.isInteger(position) && position >= 1 && position <= buttons.length ? position - 1 : -1;
    }

    function writeHistory() {
        if (!historyKey) return;
        const value = authoredIds[current] || String(current + 1);
        try {
            const url = new URL(window.location.href);
            url.searchParams.set(historyKey, value);
            window.history.pushState({ [historyKey]: value }, "", url);
        } catch (_) { }
    }

    let current = Math.max(
        panelItems.findIndex(panel => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(panel).state.contains("active")),
        buttons.findIndex(button => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(button).state.contains("active")),
        0,
    );

    function setState(element, active) {
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(element).state.toggle("active", active);
    }

    // writes the selection to the DOM and announces it
    function show(index, { focus = false, history = true } = {}) {
        current = index;
        if (history) writeHistory();

        buttons.forEach((button, buttonIndex) => {
            const active = buttonIndex === current;
            setState(button, active);
            button.setAttribute("aria-selected", String(active));
            button.tabIndex = active ? 0 : -1;
        });

        panelItems.forEach((panel, panelIndex) => {
            const active = panelIndex === current;
            setState(panel, active);
            panel.hidden = !active;
        });

        if (focus) buttons[current].focus();
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.dispatch(tabs, "pgs:tabs:change", { current, tab: buttons[current], panel: panelItems[current] });
    }

    // the tab that is already selected changes nothing: no second history entry, no second event
    function select(index, options = {}) {
        if (index === current) {
            if (options.focus) buttons[current].focus();
            return;
        }
        show(index, options);
    }

    buttons.forEach((button, index) => {
        const buttonId = button.id || `${buttonIdBase}-${index + 1}`;
        const panelId = panelItems[index].id || `${panelIdBase}-${index + 1}`;

        if (!button.id) GENERATED_IDS.add(button);
        button.id = buttonId;
        button.type = "button";
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", panelId);

        panelItems[index].id = panelId;
        panelItems[index].setAttribute("role", "tabpanel");
        panelItems[index].setAttribute("aria-labelledby", buttonId);

        button.addEventListener("click", () => select(index), { signal });
        button.addEventListener("keydown", (event) => {
            let next = null;
            if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (current + 1) % buttons.length;
            if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (current - 1 + buttons.length) % buttons.length;
            if (event.key === "Home") next = 0;
            if (event.key === "End") next = buttons.length - 1;
            if (next === null) return;

            event.preventDefault();
            select(next, { focus: true });
        }, { signal });
    });

    function destroy() {
        // a stale instance (already replaced by a refresh) must not tear down the live one
        if (API.get(tabs) !== api) return;

        controller.abort();
        API.delete(tabs);
    }

    const api = {
        element: tabs,
        list,
        panels,
        goTo: (index) => {
            if (!Number.isInteger(index) || index < 0 || index >= buttons.length) {
                throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("tabs.goTo", `index must be an integer from 0 to ${buttons.length - 1}`);
            }
            select(index);
        },
        getCurrent: () => current,
        destroy,
        refresh: () => {
            const live = API.get(tabs);
            if (live && live !== api) return live;
            destroy();
            initializeTabs(tabs);
            return API.get(tabs);
        },
    };
    // stored before the first show(), so a pgs:tabs:change listener can already reach the instance
    API.set(tabs, api);

    // the URL wins over the state written in the markup: a reload lands on the tab the reader
    // left, and the first pass only reads it — it never pushes an entry of its own
    const restored = indexFromHistory();
    show(restored === -1 ? current : restored, { history: false });

    if (historyKey) {
        window.addEventListener("popstate", () => {
            const index = indexFromHistory();
            select(index === -1 ? 0 : index, { history: false });
        }, { signal });
    }
}

function PGS_tabs_init(root = document) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "tabs").forEach(tabs => initializeTabs(tabs));
}

_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_tabs_init);

function PGS_tabs_api(selector) {
    return API.get(selector);
}

const PGS_tabs = {
    init: PGS_tabs_init,
    api: PGS_tabs_api,
};


/***/ },

/***/ "./assets/javascript/components/_toast.js"
/*!************************************************!*\
  !*** ./assets/javascript/components/_toast.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_toast: () => (/* binding */ PGS_toast)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _alerts_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_alerts.js */ "./assets/javascript/components/_alerts.js");



// the toastLoad elements already read
const LOADED = new WeakSet();

//# PGS_toast
// the single floating stack: one message at a time, fixed on screen. It only owns the container
// and reads its data (pgs-data="toast[...]"), then hands everything to the shared alert engine
// (see _alerts.js) — dismiss, timeout, countdown bar and events are the alert's own.
const fn_toast = {
    _defaults: {
        timeout: 4000
    },
    _options: ["toastLeft", "toastRight", "toastCenter", "toastBottom"],

    // a hand-written container keeps the bare name; a generated one gets the underscore, so this needs both
    _getContainer() {
        return (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document).querySelector(["toast", "_toast"]);
    },

    _getOrCreateContainer() {
        let containerToast = this._getContainer();

        if (!containerToast) {
            containerToast = document.createElement("div");
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(containerToast).add("_toast");
            document.body.appendChild(containerToast);
        }

        // a container written by hand is announced like the generated one, unless its author chose
        // other values
        if (!containerToast.hasAttribute("aria-live")) containerToast.setAttribute("aria-live", "polite");
        if (!containerToast.hasAttribute("aria-relevant")) containerToast.setAttribute("aria-relevant", "additions");

        return containerToast;
    },

    // position flags land on the container, the way Modal copies the ones on its wrapper to _dialog:
    // _toast is the pgs-generated-only token that carries them, rebuilt at every toast so one toast's
    // position never leaks into the next. They come from the position field of a toastLoad's pgs-data,
    // or the position option of a pgs.toast call. A container written by hand keeps its own
    // as the baseline
    _applyOptions(container, position = [], scope) {
        const wanted = [Array.isArray(position) ? position : String(position).split(/\s+/)].flat().filter(Boolean);
        const unknown = wanted.filter(key => !this._options.includes(key));

        if (unknown.length) _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn(scope, `unknown position ${unknown.join(", ")}; use ${this._options.join(", ")}`);

        const keys = this._options.filter(key => wanted.includes(key));

        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(container).remove("_toast");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(container).add("_toast").option("_toast").add(...keys);
    },

    _add(type, options) {
        const scope = `toast.${type}`;

        // a toast fired from a script in the head, before the body is parsed, has nowhere to go yet:
        // it is shown once the document is ready
        if (!document.body) {
            if (document.readyState === "loading") _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(() => this._add(type, options));
            else _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.warn(scope, "the document has no <body>, so the toast was not shown");
            return;
        }

        const { timeout = this._defaults.timeout, position, ...config } = _alerts_js__WEBPACK_IMPORTED_MODULE_1__.fn_alert._toOptions(options, scope);

        const toast = _alerts_js__WEBPACK_IMPORTED_MODULE_1__.fn_alert.create(type, {
            ...config,
            component: "_alert",
            dismissible: true,
            timeout,
            // the dismiss button draws dismissIcon (a cross by default), so closeTitle is its accessible name
            closeTitle: config.closeTitle ?? "Close toast"
        });

        // only one toast is shown at a time: a new one simply replaces whatever was there
        const container = this._getOrCreateContainer();
        this._applyOptions(container, position, scope);
        _alerts_js__WEBPACK_IMPORTED_MODULE_1__.fn_alert.replace(container, toast);
    },

    _dispatch(element) {
        _alerts_js__WEBPACK_IMPORTED_MODULE_1__.fn_alert.fromData(element, "toast").forEach(({ type, options }) => this._add(type, options));
    },

    //## DELETE
    deleteAll() {
        const containerToast = this._getContainer();
        if (!containerToast) return;

        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(containerToast).querySelectorAll("_alert").forEach(element => element.pgsAlertClose());
    },


    //## TRIGGER
    trigger(root = document) {
        _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "toastLoad").forEach(element => {
            if (LOADED.has(element)) return;

            LOADED.add(element);
            this._dispatch(element);
            element.remove();
        });
    }
};

function PGS_toastLoad_init(root = document) {
    fn_toast.trigger(root);
}

const PGS_toast = {
    init: PGS_toastLoad_init,
    trigger: PGS_toastLoad_init,
    error: (options = {}) => fn_toast._add("error", options),
    success: (options = {}) => fn_toast._add("success", options),
    info: (options = {}) => fn_toast._add("info", options),
    warning: (options = {}) => fn_toast._add("warning", options),
    neutral: (options = {}) => fn_toast._add("neutral", options),
    deleteAll: () => fn_toast.deleteAll()
};


//# EXECUTE
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_toastLoad_init);


/***/ },

/***/ "./assets/javascript/helper/_dom.js"
/*!******************************************!*\
  !*** ./assets/javascript/helper/_dom.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_directChild: () => (/* binding */ PGS_directChild),
/* harmony export */   PGS_directChildren: () => (/* binding */ PGS_directChildren),
/* harmony export */   PGS_dispatch: () => (/* binding */ PGS_dispatch),
/* harmony export */   PGS_roots: () => (/* binding */ PGS_roots),
/* harmony export */   PGS_uniqueId: () => (/* binding */ PGS_uniqueId)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _warn_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_warn.js */ "./assets/javascript/helper/_warn.js");



// the elements a module's init(root) has to look at: the root itself when it carries the token,
// then everything under it. Every module resolves its roots through here, so pgs.helper.init(el) on a
// node that was just inserted behaves the same whichever component the node is. `token` takes the
// same string or array that pgs().querySelectorAll does, a comma-separated string included, which is
// split here too so the check on the root itself sees each token. `scope` names the call in the
// error, so a module can pass its own ("menu.init")
function PGS_roots(root, token, scope = "helper.roots") {
    if (!(root instanceof Document || root instanceof Element)) {
        throw (0,_warn_js__WEBPACK_IMPORTED_MODULE_1__.PGS_invalid)(scope, "root must be a Document or an Element");
    }

    const tokens = [].concat(token).flatMap(item => String(item).split(",")).map(item => item.trim()).filter(Boolean);
    const roots = Array.from((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).querySelectorAll(tokens));

    if (root instanceof Element && tokens.some(item => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(root).contains(item))) roots.unshift(root);
    return roots;
}

// the children of `parent` (not the descendants) that carry the token, or any of them; the token
// takes the same forms as in PGS_roots
function PGS_directChildren(parent, token) {
    const tokens = [].concat(token).flatMap(item => String(item).split(",")).map(item => item.trim()).filter(Boolean);
    return Array.from(parent.children).filter(child => tokens.some(item => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(child).contains(item)));
}

// the first of them, or null
function PGS_directChild(parent, token) {
    return PGS_directChildren(parent, token)[0] || null;
}

// "prefix-1", "prefix-2", ... one counter per prefix, for the ids a module generates
const ID_COUNTERS = new Map();

function PGS_uniqueId(prefix) {
    const next = (ID_COUNTERS.get(prefix) || 0) + 1;
    ID_COUNTERS.set(prefix, next);
    return `${prefix}-${next}`;
}

// every pgs:* event goes through here: it bubbles, and its detail always carries the element it
// was dispatched on, next to whatever the module adds. Pass { cancelable: true } only for an
// event whose default action the author can stop (pgs:alert:buttonClick)
function PGS_dispatch(target, name, detail = {}, { cancelable = false } = {}) {
    const event = new CustomEvent(name, { bubbles: true, cancelable, detail: { element: target, ...detail } });
    target.dispatchEvent(event);
    return event;
}


/***/ },

/***/ "./assets/javascript/helper/_formValidate.js"
/*!***************************************************!*\
  !*** ./assets/javascript/helper/_formValidate.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_formValidate: () => (/* binding */ PGS_formValidate)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_toast_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_toast.js */ "./assets/javascript/components/_toast.js");
/* harmony import */ var _components_alerts_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/_alerts.js */ "./assets/javascript/components/_alerts.js");




// formMessage/formMessageTitle live only in pgs-data, and .data has no querySelector — find
// the first descendant in document order carrying either key's payload directly
function findDataDescendant(root, keys) {
    for (const element of root.querySelectorAll("[pgs-data]")) {
        if (keys.some(key => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(element).data.getValueBrackets(key) !== undefined)) return element;
    }
    return null;
}

// the instance of every form: building a second one on the same form replaces the first
// (see the constructor)
const INSTANCES = new WeakMap();

class PGS_formValidate {
    #messageDefaults = {
        formFieldErrorTitle: "Error!",
        formFieldError: "Please complete this field.",
        formFieldsError: "Please complete all required fields.",
        formSuccessTitle: "Submitted",
        formSuccess: "Submitted successfully."
    };
    #temporaryFieldErrors = new Map();
    #insideValidatedCallback = false;
    // one controller for every listener the instance adds to the form, so destroy() removes them all
    #controller = new AbortController();

    constructor(form, options = {}) {
        if (!(form instanceof Element)) {
            throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("helper.formValidate", "form must be an element");
        }
        if (!options || typeof options !== "object" || Array.isArray(options)) {
            throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("helper.formValidate", "options must be an object");
        }
        // every option is checked before the form is touched, so an invalid one leaves it as it was
        this.#validateMessages(options.message);

        this.container = form;
        this._rules = [];
        this.showSuccessOnValidate = options.showSuccessOnValidate !== false;
        this.alertContainer = options.alertContainer;

        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(this.container).add("formValidate");
        this.#initializeMessages(options.message);

        // a form has one validator: a second one built on it would stack its own click listener and
        // its own validator() callbacks on top of the first, so every submit would validate and
        // call back twice. The last one built wins and the previous one is destroyed, the same way
        // a new init() after a destroy() starts over; an instance still held elsewhere stops
        // reacting, it does not keep running beside the new one
        INSTANCES.get(form)?.destroy();
        INSTANCES.set(form, this);

        this.container.setAttribute("novalidate", "");

        // a field clears its error as soon as it is used: a click, a keystroke (input) or a choice made
        // without the pointer (change, as a select or a file picker fires it). One listener per event
        // on the form serves every field, the ones added after this point too, so validate() has
        // nothing to attach and can run any number of times without stacking listeners
        for (const type of ["click", "input", "change"]) {
            this.container.addEventListener(type, event => this.#clearErrorOnUse(event), { signal: this.#controller.signal });
        }
    }

    //# DESTROY
    // removes the listeners the instance added to the form: the ones that clear an error and
    // every validator(). The state, the novalidate attribute and the messages stay as they are
    destroy() {
        this.#controller.abort();
        if (INSTANCES.get(this.container) === this) INSTANCES.delete(this.container);
    }

    // what shows the errors and the success: an alert when the form has somewhere for it (the
    // alertContainer option, or a pgs="alertContainer" inside the form) and a toast when it has not.
    // Read each time a notice is shown, so a container added later counts
    #hasAlertContainer() {
        return Boolean(this.alertContainer || (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(this.container).querySelector("alertContainer"));
    }

    // where the alert goes: the alertContainer option, which can sit anywhere in the document. The
    // alert engine only accepts a container inside the root it is given, so one outside the form
    // (an element, or a selector that only matches outside it) is placed by giving it the document
    // as the root; with none, the alert is placed inside the form
    #alertPlacement() {
        const container = this.alertContainer;

        if (container instanceof Element && !this.container.contains(container)) {
            return { root: container.ownerDocument, container };
        }

        if (typeof container === "string" && !this.container.querySelector(container)) {
            const outside = this.container.ownerDocument.querySelector(container);
            if (outside) return { root: outside.ownerDocument, container: outside };
        }

        return { root: this.container, container };
    }

    #clearErrorOnUse(event) {
        const field = event.target.closest?.("input, textarea, select");
        if (!field) return;

        // the field that failed, or the fieldset that did when the control is one of its group
        const errorTarget = field.closest("[pgs-state~='errorField'], [pgs-state~='errorFieldset']");
        if (errorTarget) this.#removeFieldError(errorTarget);
    }

    #validateMessages(value) {
        if (value === undefined) return;
        if (!value || typeof value !== "object" || Array.isArray(value)) {
            throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("helper.formValidate", "message must be an object");
        }

        Object.entries(value).forEach(([key, message]) => {
            if (!(key in this.#messageDefaults)) {
                throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("helper.formValidate", `unknown form message option "${key}"`);
            }
            if (message !== undefined && typeof message !== "string") {
                throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("helper.formValidate", `form message option "${key}" must be a string`);
            }
        });
    }

    #initializeMessages(value = {}) {
        this.#validateMessages(value);

        const formData = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(this.container).data;
        const initialMessages = {
            ...this.#messageDefaults,
            ...Object.fromEntries(
                Object.entries(value).filter(([, message]) => message !== undefined)
            )
        };

        Object.entries(initialMessages).forEach(([key, message]) => {
            if (formData.getValueBrackets(key) === undefined) formData.setValueBrackets(key, message);
        });
    }

    #getMessage(key) {
        return (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(this.container).data.getValueBrackets(key);
    }

    temporaryFieldError = {
        set: (field, options = {}) => {
            if (!field || typeof field.matches !== "function" || !this.container.contains(field)) {
                throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("helper.formValidate.temporaryFieldError.set", "field must be an element contained in the form");
            }

            if (typeof options === "string") options = { message: options };
            if (!options || typeof options !== "object" || Array.isArray(options)) {
                throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("helper.formValidate.temporaryFieldError.set", "options must be an object or a string");
            }

            this.#temporaryFieldErrors.set(field, {
                title: options.title || "",
                message: options.message || ""
            });
            this.validate();
            return this.temporaryFieldError;
        },

        remove: (field) => {
            this.#removeFieldError(field);
            return this.temporaryFieldError;
        },

        clear: () => {
            [...this.#temporaryFieldErrors.keys()].forEach(field => {
                this.#removeFieldError(field);
            });
            return this.temporaryFieldError;
        }
    };

    // the labels of a field that failed: the label that names the control with a for, the one that wraps it,
    // and a label written right before the control or before the label that wraps it (the label of a field,
    // which is a span or a legend that is not a <label>). A fieldset has none: it is marked errorFieldset and
    // nothing inside it is
    #labelsOf(field) {
        const labels = new Set();
        const isLabel = element => element?.matches?.("label, legend, [pgs~='label'], [pgs*='label[']");

        if (field.matches("fieldset")) return [];

        if (field.id) {
            const named = this.container.querySelector(`label[for="${CSS.escape(field.id)}"]`);
            if (named) labels.add(named);
        }

        const wrapping = field.closest("label");
        if (wrapping && this.container.contains(wrapping)) labels.add(wrapping);

        for (const neighbour of [field.previousElementSibling, wrapping?.previousElementSibling]) {
            if (isLabel(neighbour)) labels.add(neighbour);
        }

        return [...labels];
    }

    // helpers
    #help = {
        // supports the native required attribute, data-required and aria-required
        isRequired(field) {
            if (!field) return false;

            const required = field.required === true || field.dataset.required === "true" || field.getAttribute('aria-required') === "true";
            return required && !field.hidden; // only the "hidden" attribute/property counts
        },
        // input (not special ones), textarea and select: empty when the value is "" or only spaces
        isEmptyTextLike(field) { return !String(field?.value ?? "").trim(); },
        // reads the name safely
        getGroupName(field) { return field?.name || field?.getAttribute?.("name") || ""; }
    };


    // inputs and other elements
    #inputValue(container) {

        //## add rule
        const ruleInvalidFields = [];
        for (const rule of this._rules) {
            const res = rule(container);

            // a rule can return:
            // • null/undefined => ok
            // • an element => invalid
            // • an array of elements => invalid
            if (!res) continue;

            if (Array.isArray(res)) ruleInvalidFields.push(...res);
            else ruleInvalidFields.push(res);
        }

        //## INPUT 
        // text-like inputs (hidden, disabled, checkbox, radio and file ones are left out)
        const textInputs = Array.from(container.querySelectorAll("input")).filter((input) => {
            if (input.disabled) return false;
            if (input.type === "hidden") return false;
            if (input.type === "checkbox" || input.type === "radio" || input.type === "file") return false;

            // only validated when the field is required
            if (!this.#help.isRequired(input)) return false;

            return this.#help.isEmptyTextLike(input);
        });

        //## TEXTAREA 
        // required and empty
        const textareas = Array.from(container.querySelectorAll("textarea")).filter((ta) => {
            if (ta.disabled) return false;
            if (!this.#help.isRequired(ta)) return false;
            return this.#help.isEmptyTextLike(ta);
        });

        //## SELECT 
        // required and empty
        const selects = Array.from(container.querySelectorAll("select")).filter((sel) => {
            if (sel.disabled) return false;
            if (!this.#help.isRequired(sel)) return false;
            return this.#help.isEmptyTextLike(sel);
        });

        //## RADIO 
        // required: a radio group with nothing checked reports the error on the first radio of the group
        const radios = Array.from(container.querySelectorAll('input[type="radio"]')).filter((r) => !r.disabled);
        const requiredRadioGroups = new Map(); // name -> [elements]
        for (const r of radios) {
            if (!this.#help.isRequired(r)) continue;
            const name = this.#help.getGroupName(r);
            if (!name) continue;
            if (!requiredRadioGroups.has(name)) {
                requiredRadioGroups.set(name, radios.filter(radio => this.#help.getGroupName(radio) === name));
            }
        }
        const radioGroupErrors = [];
        for (const [name, group] of requiredRadioGroups.entries()) {
            const anyChecked = group.some((r) => r.checked);
            if (!anyChecked) {
                radioGroupErrors.push(group[0].closest("fieldset") || group[0]);
            }
        }

        //## CHECKBOX 
        // required: it can be a single required checkbox (it has to be checked)
        // or a checkbox group (same name) with at least one box ticked. As for the radios, one
        // required box makes its whole group required, and a box of the group that is not marked
        // required answers for it too
        const checkboxes = Array.from(container.querySelectorAll('input[type="checkbox"]')).filter((c) => !c.disabled);
        const requiredCheckboxSingles = [];
        const requiredCheckboxGroups = new Map(); // name -> [elements]
        for (const c of checkboxes) {
            if (!this.#help.isRequired(c)) continue;

            const name = this.#help.getGroupName(c);
            if (!name) {
                // a checkbox with no name is treated as a single required field
                if (!c.checked) requiredCheckboxSingles.push(c);
                continue;
            }

            // grouped by name, so a group answers as one field: every enabled box of that name
            if (!requiredCheckboxGroups.has(name)) {
                requiredCheckboxGroups.set(name, checkboxes.filter(box => this.#help.getGroupName(box) === name));
            }
        }
        const checkboxGroupErrors = [];
        for (const [name, group] of requiredCheckboxGroups.entries()) {
            // a group needs at least one box ticked; a lone box behaves as a single required field.
            // A group that sits in a fieldset reports the fieldset
            const anyChecked = group.some((c) => c.checked);
            if (!anyChecked) {
                checkboxGroupErrors.push(group[0].closest("fieldset") || group[0]);
            }
        }

        //## FILE 
        // required: no file chosen
        const fileInputs = Array.from(container.querySelectorAll('input[type="file"]')).filter((f) => {
            if (f.disabled) return false;
            if (!this.#help.isRequired(f)) return false;
            return !(f.files && f.files.length > 0);
        });

        // the result: every field to be marked as failing
        const invalidFields = [
            textInputs,
            textareas,
            selects,
            radioGroupErrors,
            requiredCheckboxSingles,
            checkboxGroupErrors,
            fileInputs,
            ruleInvalidFields,
            [...this.#temporaryFieldErrors.keys()]
        ];

        return [...new Set(invalidFields.flat())];
    }

    //## ADD
    #addFieldError(field, i = 0, total = 1) {
        // a fieldset that fails (a group of radios or checkboxes) is marked errorFieldset, and only it:
        // the controls it groups are not
        ;(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(field).state.add(field.matches("fieldset") ? "errorFieldset" : "errorField");
        this.#labelsOf(field).forEach(label => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(label).state.add("errorLabel"));

        // the first invalid field is the one that scrolls into view and speaks for all of them
        if (i !== 0) return;
        field.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });

        const messageSource = field.matches("fieldset")
            ? findDataDescendant(field, ["formMessage", "formMessageTitle"])
            : field;
        const source = messageSource || field;
        const temporaryError = this.#temporaryFieldErrors.get(field);
        const fieldTitle = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(source).data.getValueBrackets("formMessageTitle");
        const fieldMessage = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(source).data.getValueBrackets("formMessage");
        const title = temporaryError?.title || fieldTitle || this.#getMessage("formFieldErrorTitle");
        const description = total > 1
            ? this.#getMessage("formFieldsError")
            : temporaryError?.message || fieldMessage || this.#getMessage("formFieldError");

        if (this.#hasAlertContainer()) {
            _components_alerts_js__WEBPACK_IMPORTED_MODULE_2__.PGS_alert.error({
                title: title,
                description: description,
                ...this.#alertPlacement()
            });
        } else {
            _components_toast_js__WEBPACK_IMPORTED_MODULE_1__.PGS_toast.error({
                title: title,
                description: description
            });
        }
    }

    //## REMOVE
    #removeFieldError(field) {
        this.#temporaryFieldErrors.delete(field);
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(field).state.remove("errorField").remove("errorFieldset");
        this.#labelsOf(field).forEach(label => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(label).state.remove("errorLabel"));
    }

    // success
    success(description = this.#getMessage("formSuccess"), title = this.#getMessage("formSuccessTitle")) {
        if (this.#insideValidatedCallback || this.validate() === true) {

            if (this.#hasAlertContainer()) {
                _components_alerts_js__WEBPACK_IMPORTED_MODULE_2__.PGS_alert.success({
                    title,
                    description,
                    ...this.#alertPlacement()
                });
            } else {
                _components_toast_js__WEBPACK_IMPORTED_MODULE_1__.PGS_toast.success({
                    title,
                    description
                });
            }
        }
    }


    // validate
    validate() {
        const invalid = this.#inputValue(this.container);

        // clean up the errors that no longer apply
        for (const state of ["errorField", "errorFieldset"]) {
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(this.container).state.querySelectorAll(state).forEach(element => {
                if (!invalid.includes(element)) this.#removeFieldError(element);
            });
        }

        // add the errors where needed
        invalid.forEach((el, i) => this.#addFieldError(el, i, invalid.length))

        //## status form
        if (invalid.length) {
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(this.container).state.remove("success").add("errorForm");
            return false;
        } else {
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(this.container).state.remove("errorForm").add("success");
            return true;
        }
    }

    //# EVENT VALIDATOR
    validator(callback, eventName = "submit") {
        if (typeof callback !== "function") throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("helper.formValidate.validator", "callback must be a function");
        if (typeof eventName !== "string" || !eventName.trim()) throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("helper.formValidate.validator", "eventName must be a non-empty string");

        this.container.addEventListener(eventName, event => {
            event.preventDefault();
            this.temporaryFieldError.clear();
            if (!this.validate()) return;

            this.#insideValidatedCallback = true;

            try {
                if (this.showSuccessOnValidate) this.success();
                callback(event);
            } finally {
                this.#insideValidatedCallback = false;
            }
        }, { signal: this.#controller.signal });

        return this;
    }

    //# ADD RULE
    addNewRule(rule) {
        if (typeof rule !== "function") throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("helper.formValidate.addNewRule", "rule must be a function");
        this._rules.push(rule);
        return this;
    }
}


/***/ },

/***/ "./assets/javascript/helper/_init.js"
/*!*******************************************!*\
  !*** ./assets/javascript/helper/_init.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_init: () => (/* binding */ PGS_init)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


function PGS_init(root = document) {
    if (!(root instanceof Document || root instanceof Element)) {
        throw _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.invalid("helper.init", "root must be a Document or an Element");
    }

    const initialized = new Set();

    // pgs.helper holds helper functions, and its own init is this function: it is not a module to walk
    Object.entries(_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs).forEach(([name, module]) => {
        if (name === "helper") return;

        const init = module?.init;
        if (typeof init !== "function" || initialized.has(init)) return;

        initialized.add(init);
        init(root);
    });

    return root;
}


/***/ },

/***/ "./assets/javascript/helper/_onDocumentReady.js"
/*!******************************************************!*\
  !*** ./assets/javascript/helper/_onDocumentReady.js ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_onDocumentReady: () => (/* binding */ PGS_onDocumentReady)
/* harmony export */ });
// runs the callback once the DOM is parsed. Without a document (server-side rendering, a test
// runner) there is nothing to wait for or to run against, so it does nothing
function PGS_onDocumentReady(callback) {
    if (typeof document === "undefined") return;

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => callback(), { once: true });
        return;
    }

    callback();
}


/***/ },

/***/ "./assets/javascript/helper/_text.js"
/*!*******************************************!*\
  !*** ./assets/javascript/helper/_text.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_escapeHtml: () => (/* binding */ PGS_escapeHtml),
/* harmony export */   PGS_formatText: () => (/* binding */ PGS_formatText),
/* harmony export */   PGS_normalizeText: () => (/* binding */ PGS_normalizeText)
/* harmony export */ });
// escapes text that gets interpolated into innerHTML, shared by the components that build their own
// markup from supplied strings: the alert card (the titles and descriptions of alerts, and of
// the notifications and toasts built on it) and the search suggestions (their labels)
function PGS_escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

// the form two texts are compared in: lower case, without accents and without the spaces at the ends, so
// "citta" finds "Città". Shared by the lists that filter their options as the reader types (the select box
// with selectBoxSearch, the search suggestions of an array source)
function PGS_normalizeText(value) {
    return String(value ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase()
        .trim();
}

// the shared bit of markdown the alert card accepts in its title and description: **bold** and line
// breaks, applied after escaping so the source text can contain < > & unescaped
function PGS_formatText(value) {
    return PGS_escapeHtml(value)
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\r?\n/g, "<br>");
}


/***/ },

/***/ "./assets/javascript/helper/_throttle.js"
/*!***********************************************!*\
  !*** ./assets/javascript/helper/_throttle.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_rafThrottle: () => (/* binding */ PGS_rafThrottle),
/* harmony export */   PGS_watchDocument: () => (/* binding */ PGS_watchDocument)
/* harmony export */ });
// runs the callback at most once per frame, however many times the returned function is called.
// The arguments of the last call in the frame are the ones it receives. `.cancel()` drops a call
// that has not run yet, for the destroy() of a module
function PGS_rafThrottle(callback) {
    let frame = 0;
    let lastArgs = [];

    function throttled(...args) {
        lastArgs = args;
        if (frame) return;

        frame = requestAnimationFrame(() => {
            frame = 0;
            callback(...lastArgs);
        });
    }

    throttled.cancel = () => {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
    };

    return throttled;
}

// watches the whole document for nodes that arrive later and calls back once per frame, for the
// modules that have to find their own markup after the page is ready (header, navSmart). Returns
// the observer so a caller can disconnect it, or null when there is no document to watch
function PGS_watchDocument(callback, options = { childList: true, subtree: true }) {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") return null;

    const throttled = PGS_rafThrottle(() => callback());
    const observer = new MutationObserver(throttled);
    observer.observe(document.documentElement, options);

    // a change seen just before disconnect() would still call back on the next frame: disconnecting
    // drops that pending call too
    const disconnect = observer.disconnect.bind(observer);
    observer.disconnect = () => {
        throttled.cancel();
        disconnect();
    };

    return observer;
}


/***/ },

/***/ "./assets/javascript/helper/_warn.js"
/*!*******************************************!*\
  !*** ./assets/javascript/helper/_warn.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_invalid: () => (/* binding */ PGS_invalid),
/* harmony export */   PGS_warn: () => (/* binding */ PGS_warn)
/* harmony export */ });
// one voice for every message the library prints or throws: "pgs.<module>.<method>(): <what>".
// The scope is the call the author made ("tabs.init", "modal.open", "header.init"), so a line in
// the console says which module spoke without anybody having to search for the text

// invalid markup or a request that can be skipped: the page keeps working, the author is told
function PGS_warn(scope, message, ...details) {
    console.warn(`pgs.${scope}(): ${message}`, ...details);
}

// invalid input to a public method: `throw PGS_invalid("summary.init", "message must be an object")`
function PGS_invalid(scope, message) {
    return new TypeError(`pgs.${scope}(): ${message}`);
}


/***/ },

/***/ "./assets/javascript/layout/_header.js"
/*!*********************************************!*\
  !*** ./assets/javascript/layout/_header.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_header: () => (/* binding */ PGS_header)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


//= HEADER
//# COMPACT BREAKPOINT
// Width at or below which the header switches to its compact layout even when the content
// still fits, so a wide header can be compact on purpose.
// headerCompactFrom[600] wins with its own pixel value, otherwise the named options
// (headerCompactTablet, headerCompactLaptop, ...) set --header-compact-breakpoint in the
// SCSS, so the breakpoint values stay defined in one place: the default (100px) too. Without the
// stylesheet there is no breakpoint, and only an overflowing content makes the header compact.
function getCompactBreakpoint(header) {
    const custom = parseFloat((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).data.getValueBrackets("headerCompactFrom"));
    if (Number.isFinite(custom)) return custom;

    const declared = parseFloat(window.getComputedStyle(header).getPropertyValue("--header-compact-breakpoint"));
    return Number.isFinite(declared) ? declared : 0;
}

//# OVERFLOW TOLERANCE
// scrollWidth and clientWidth are whole pixels while the layout underneath is fractional, so a
// header whose content almost exactly fills the row can report a pixel of overflow that is not
// there. Two pixels absorb that without letting real overflow through.
//
// It does not absorb anything larger, and that is on purpose. scrollWidth also counts whatever is
// positioned absolutely inside the header: a badge hung past the edge of a button adds its overhang
// to every measurement, the comparison is then true at any width, and the header stays compact for
// good. Raising this number would hide that instead of fixing it, so if the header ever gets stuck
// compact, look for what sticks out past the right edge of header-element rather than tuning here.
const OVERFLOW_TOLERANCE = 2;

//# RESIZE
// a header only reaches here once it holds a header-element (see initHeader). Every observer and
// throttle it starts is released by the function it returns
function initResize(header) {
    const headerElements = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).querySelectorAll("header-element");
    const releases = [];

    headerElements.forEach(selectHeader => {

        //## COMPACT LAYOUT
        // how much room the full layout needs, learned the first time it does not fit. It cannot be
        // measured while compact, because header-element-onlyFull is hidden and reports zero width.
        let requiredWidth = 0;

        function compact(headerElement) {
            const isCompact = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(headerElement).state.contains("compact");
            const overflows = headerElement.scrollWidth > headerElement.clientWidth + OVERFLOW_TOLERANCE;

            const setCompact = (value) => {
                (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).state.toggle("compact", value);
                (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(headerElement).state.toggle("compact", value);
            };

            // while the full layout is on screen its scrollWidth is what it needs, and this is the only
            // moment it can be learned: once compact, header-element-onlyFull is hidden and reports zero
            if (!isCompact && overflows) requiredWidth = headerElement.scrollWidth;

            // a breakpoint declared on the header wins over any measurement
            if (window.innerWidth <= getCompactBreakpoint(header)) return setCompact(true);

            // compact: stay only while the room that was missing is still missing. With nothing learned
            // the page loaded compact and the full layout fitted at that width, so let it back in
            if (isCompact) return setCompact(requiredWidth ? headerElement.clientWidth < requiredWidth : false);
            setCompact(overflows);
        }

        //## RESIZE
        // throttled to avoid ResizeObserver loop warnings
        const scheduleCompact = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.rafThrottle(() => compact(selectHeader));

        const observer = new ResizeObserver(scheduleCompact);
        observer.observe(selectHeader);

        // MutationObserver, not ResizeObserver: won't loop back from compact()'s own show/hide toggles
        const childObserver = new MutationObserver(scheduleCompact);
        childObserver.observe(selectHeader, { childList: true, subtree: true });

        //## AFTER LOAD
        // the first measurement can come before the page is done: a web font still loading or a menu
        // not yet in its final shape make the full layout look wider than it is. The header learns
        // too big a width, goes compact, and from there nothing changes its size to make it look
        // again. Once the fonts and the page have loaded, forget that width and measure again from
        // the full layout, in the same frame, so nothing flickers
        const loaded = new AbortController();
        const remeasure = () => {
            requiredWidth = 0;
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).state.toggle("compact", false);
            (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(selectHeader).state.toggle("compact", false);
            compact(selectHeader);
        };
        if (document.readyState !== "complete") window.addEventListener("load", remeasure, { once: true, signal: loaded.signal });
        document.fonts?.addEventListener("loadingdone", remeasure, { signal: loaded.signal });

        releases.push(() => {
            observer.disconnect();
            childObserver.disconnect();
            scheduleCompact.cancel();
            loaded.abort();
        });

        //## INITIAL CHECK
        compact(selectHeader);
    });

    return () => releases.forEach(release => release());
}

//# HEADER HEIGHT
// returns the throttled measure, so the module can ask for another one when a sibling header goes
// away, and the function that releases the observer and the throttle
function initHeight(header, signal) {
    //## PRIMARY HEADER
    // the one header that publishes --_header-height and --_header-heightScroll: the headerMain
    // one, or else the first live header in the page
    function getPrimaryHeader() {
        const headers = getLiveHeaders();
        return headers.find(header => (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).option("header").contains("headerMain")) || headers[0] || null;
    }

    //## HEIGHT
    function headerHeight() {
        // --_header-height is what pushes the page down, so only one header can own it. Ownership
        // is checked here rather than at init, so a header declaring headerMain later still
        // takes over from the fallback
        if (getPrimaryHeader() !== header) return;

        const wordPressBar = parseInt(window.getComputedStyle(document.documentElement).marginTop, 10) || 0;
        const height = header.offsetHeight + wordPressBar;
        const scrollHeight = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).state.contains("hiddenByScroll") ? 0 : height;

        document.documentElement.style.setProperty("--_header-height", `${height}px`);
        document.documentElement.style.setProperty("--_header-heightScroll", `${scrollHeight}px`);
    }

    const scheduleHeaderHeight = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.rafThrottle(headerHeight);

    const headerHeightObserver = new ResizeObserver(scheduleHeaderHeight);
    headerHeightObserver.observe(header);
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).querySelectorAll("header-element").forEach(element => headerHeightObserver.observe(element));

    document.fonts?.ready?.then(() => {
        if (!signal.aborted) scheduleHeaderHeight();
    });

    scheduleHeaderHeight();
    window.addEventListener("resize", scheduleHeaderHeight, { signal });
    window.addEventListener("scroll", scheduleHeaderHeight, { passive: true, signal });

    return {
        schedule: scheduleHeaderHeight,
        release() {
            headerHeightObserver.disconnect();
            scheduleHeaderHeight.cancel();
        }
    };
}

//# SCROLL
// hides the header while the reader scrolls down and brings it back on the way up, on screens
// up to 900px tall, where a pinned header costs too much of the page
const SCROLL_MAX_HEIGHT = 900;

function initScroll(header, signal) {
    if (!(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).option("header").contains("headerScroll")) return;

    let lastScrollY = window.scrollY;
    const headerElements = (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).querySelectorAll("header-element");

    function setHidden(hidden) {
        headerElements.forEach(element => element.style.transform = hidden ? "translateY(-100%)" : "translateY(0)");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).state.toggle("hiddenByScroll", hidden);
    }

    // a window that grows past the limit while the header is hidden would otherwise keep it hidden
    // for good, since nothing below brings it back on a tall screen
    function showIfTall() {
        if (window.innerHeight > SCROLL_MAX_HEIGHT && (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).state.contains("hiddenByScroll")) setHidden(false);
    }

    window.addEventListener("scroll", () => {
        const currentScrollY = window.scrollY;

        if (window.innerHeight <= SCROLL_MAX_HEIGHT) setHidden(currentScrollY >= 80 && currentScrollY > lastScrollY);
        else showIfTall();

        lastScrollY = currentScrollY;
    }, { passive: true, signal });

    window.addEventListener("resize", showIfTall, { signal });

    // destroy() gives the header back as it found it: no inline transform, no hiddenByScroll
    signal.addEventListener("abort", () => {
        headerElements.forEach(element => element.style.transform = "");
        (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).state.remove("hiddenByScroll");
    }, { once: true });
}

//# PRELOAD
// --_header-height and --_header-heightScroll have a "dummy preload" default in the stylesheet, so a
// page that is still loading already leaves room for a header. A page that has no header would keep
// that room for good, under the footer, the toast and the modal: with no header in the document
// the properties are published as 0 instead, and a header that arrives later measures them again
function publishPreload() {
    if (typeof document === "undefined" || getLiveHeaders().length) return;

    document.documentElement.style.setProperty("--_header-height", "0px");
    document.documentElement.style.setProperty("--_header-heightScroll", "0px");
}

//# INSTANCES
const API = new WeakMap();
// the headers with a live instance, each with its throttled height measure and what releases it:
// walked to drop the ones that left the page, and to hand the height over to a header that is
// still there
const INSTANCES = new Map();
// the headers whose destroy() was asked for while they are still in the page: the watch that finds
// new headers must not build them again behind the author's back. init() and refresh() lift it
const STOPPED = new WeakSet();

// a header that left the page takes its instance with it. Not marked as stopped: the same node can
// come back, and the watch then builds it again
function pruneHeaders() {
    Array.from(INSTANCES.keys()).forEach(header => {
        if (!header.isConnected) teardown(header, false);
    });
}

function teardown(header, stop) {
    const entry = INSTANCES.get(header);
    if (!entry) return;

    entry.release();
    if (stop) STOPPED.add(header);
    INSTANCES.delete(header);
    API.delete(header);

    // what the header published is no longer anybody's: another header takes it over, and with
    // none left the preload goes to 0
    INSTANCES.forEach(item => item.schedule());
    publishPreload();
}

//# INIT
// builds the instance of one header and returns its API, or undefined when it is not ready (no
// header-element) or already has one
function initHeader(header) {
    if (API.has(header)) return;
    if (!(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(header).querySelector("header-element")) return;

    const controller = new AbortController();
    const { signal } = controller;

    const releaseResize = initResize(header);
    const height = initHeight(header, signal);
    initScroll(header, signal);

    const api = {
        element: header,
        destroy() {
            // a stale instance (already replaced by a refresh) must not tear down the live one
            if (API.get(header) === api) teardown(header, true);
        },
        refresh() {
            const live = API.get(header);
            if (live && live !== api) return live;
            teardown(header, false);
            STOPPED.delete(header);
            return initHeader(header);
        },
    };

    API.set(header, api);
    INSTANCES.set(header, {
        schedule: height.schedule,
        release() {
            controller.abort();
            releaseResize();
            height.release();
        }
    });
    return api;
}

// the headers in the page that have a live instance, in document order. A header is only built once
// it holds a header-element, which is where every measurement happens, and one whose destroy() was
// called no longer counts even while it stays in the page, so what it published goes to another
// header or back to 0
function getLiveHeaders() {
    return Array.from((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document).querySelectorAll("header")).filter(header => API.has(header));
}

function PGS_header_init(root = document) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "header", "header.init").forEach(header => {
        STOPPED.delete(header);
        initHeader(header);
    });
    publishPreload();
}

// headers can arrive later, and there may be more than one, so the watch stays on instead of
// stopping at the first: a pass is cheap and every header is initialized only once. The same pass
// lets go of the headers that left the page
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_header_init);
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.watchDocument(() => {
    pruneHeaders();
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(document, "header").filter(header => !STOPPED.has(header)).forEach(initHeader);
    publishPreload();
});

//# API
function PGS_header_api(selector) {
    return API.get(selector);
}

//# EXPORT
const PGS_header = {
    init: PGS_header_init,
    api: PGS_header_api
};


/***/ },

/***/ "./assets/javascript/layout/_navSmart.js"
/*!***********************************************!*\
  !*** ./assets/javascript/layout/_navSmart.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PGS_navSmart: () => (/* binding */ PGS_navSmart)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");


//= NAV SMART
// publishes the room the bar takes at the bottom of the screen, the way the header publishes its own:
// --_navSmart-height is the whole distance from the bottom edge of the screen to the top of the bar
// (the pills plus the gap the bar keeps from the edge, and the safe area on a phone), and
// --_navSmart-heightScroll is kept equal to it, the same name the header gives its own pair. Both
// are 0 while a media query hides the bar. Padding the end of a page by either one keeps its last
// lines from sitting under it.

const API = new WeakMap();
// the bars with a live instance, each with its throttled measure and what releases it: walked to
// drop the ones that left the page, and to hand the variables to a bar that is still there
const INSTANCES = new Map();
// the bars whose destroy() was asked for while they are still in the page: the watch that finds new
// bars must not build them again behind the author's back. init() and refresh() lift it
const STOPPED = new WeakSet();

// the bars in the page that have a live instance, in document order. A bar is only built once it
// holds a navSmart-element, which is where the pills are, and one whose destroy() was called no
// longer counts even while it stays in the page, so the variables go to another bar or back to 0
function getLiveNavSmart() {
    return Array.from((0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(document).querySelectorAll("navSmart")).filter(bar => API.has(bar));
}

// only one bar can own the variables. The bar that is pinned to the screen does: a navSmart written
// as an example inside a page flows with it, takes no room at the bottom, and so never owns them.
// One that is on screen wins over one a media query has hidden; with none on screen the first
// pinned one still owns them, and publishes 0. Ownership is checked at every measure, so a bar
// added later takes over from a missing one
function getPrimaryNavSmart() {
    const pinned = getLiveNavSmart().filter(bar => window.getComputedStyle(bar).position === "fixed");
    return pinned.find(bar => bar.getClientRects().length) || pinned[0] || null;
}

// a site added to the Home Screen of an iPhone reports navigator.standalone, but not the
// display-mode media query that every other browser answers
function isInstalledApp() {
    return navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
}

//# PRELOAD
// --_navSmart-height and --_navSmart-heightScroll have a "dummy preload" default in the stylesheet,
// so a page that is still loading already leaves room for the bar. A page with no pinned bar would
// keep that room for good, under the footer, the toast and the modal: with no pinned navSmart in the
// document the properties are published as 0 instead, and a bar that arrives later measures them
function publishPreload() {
    if (typeof document === "undefined" || getPrimaryNavSmart()) return;

    document.documentElement.style.setProperty("--_navSmart-height", "0px");
    document.documentElement.style.setProperty("--_navSmart-heightScroll", "0px");
}

// a bar that left the page takes its instance with it. Not marked as stopped: the same node can come
// back, and the watch then builds it again
function pruneNavSmart() {
    Array.from(INSTANCES.keys()).forEach(bar => {
        if (!bar.isConnected) teardown(bar, false);
    });
}

function teardown(bar, stop) {
    const entry = INSTANCES.get(bar);
    if (!entry) return;

    entry.release();
    if (stop) STOPPED.add(bar);
    INSTANCES.delete(bar);
    API.delete(bar);

    // what the bar published is no longer anybody's: another bar takes it over, and with none
    // pinned the preload goes to 0
    INSTANCES.forEach(item => item.schedule());
    publishPreload();
}

//# INIT
// builds the instance of one bar and returns its API, or undefined when it is not ready (no
// navSmart-element) or already has one
function initNavSmart(bar) {
    if (API.has(bar)) return;
    if (!(0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(bar).querySelector("navSmart-element")) return;

    const controller = new AbortController();
    const { signal } = controller;

    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(bar).state.toggle("installedApp", isInstalledApp());

    function measure() {
        if (getPrimaryNavSmart() !== bar) return;

        // from the top of the bar to the bottom of the screen: whatever the bar sits on counts, whether
        // it is its own offset from the edge or the safe area of a phone
        // a bar a media query has hidden (display: none) has no box and takes no room
        const height = bar.getClientRects().length
            ? Math.max(0, Math.round(window.innerHeight - bar.getBoundingClientRect().top))
            : 0;

        document.documentElement.style.setProperty("--_navSmart-height", `${height}px`);
        document.documentElement.style.setProperty("--_navSmart-heightScroll", `${height}px`);
    }

    const schedule = _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.rafThrottle(measure);

    const observer = new ResizeObserver(schedule);
    observer.observe(bar);
    (0,_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)(bar).querySelectorAll("navSmart-element").forEach(element => observer.observe(element));

    const attributeObserver = new MutationObserver(schedule);
    attributeObserver.observe(bar, { attributes: true, attributeFilter: ["class", "style"] });

    document.fonts?.ready?.then(() => {
        if (!signal.aborted) schedule();
    });
    window.addEventListener("resize", schedule, { signal });
    schedule();

    const api = {
        element: bar,
        destroy() {
            // a stale instance (already replaced by a refresh) must not tear down the live one
            if (API.get(bar) === api) teardown(bar, true);
        },
        refresh() {
            const live = API.get(bar);
            if (live && live !== api) return live;
            teardown(bar, false);
            STOPPED.delete(bar);
            return initNavSmart(bar);
        },
    };

    API.set(bar, api);
    INSTANCES.set(bar, {
        schedule,
        release() {
            controller.abort();
            observer.disconnect();
            attributeObserver.disconnect();
            schedule.cancel();
        }
    });
    return api;
}

function PGS_navSmart_init(root = document) {
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(root, "navSmart", "navSmart.init").forEach(bar => {
        STOPPED.delete(bar);
        initNavSmart(bar);
    });
    publishPreload();
}

// a bar can arrive later, and there may be several, so the watch stays on: a pass is cheap and
// every bar is initialized only once. The same pass lets go of the bars that left the page
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.onDocumentReady(PGS_navSmart_init);
_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.watchDocument(() => {
    pruneNavSmart();
    _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.roots(document, "navSmart").filter(bar => !STOPPED.has(bar)).forEach(initNavSmart);
    publishPreload();
});

//# API
function PGS_navSmart_api(selector) {
    return API.get(selector);
}

//# EXPORT
const PGS_navSmart = {
    init: PGS_navSmart_init,
    api: PGS_navSmart_api
};


/***/ },

/***/ "./assets/javascript/modules/accordion.js"
/*!************************************************!*\
  !*** ./assets/javascript/modules/accordion.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_accordion_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_accordion.js */ "./assets/javascript/components/_accordion.js");
// accordion: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ accordion: _components_accordion_js__WEBPACK_IMPORTED_MODULE_1__.PGS_accordion });


/***/ },

/***/ "./assets/javascript/modules/alerts.js"
/*!*********************************************!*\
  !*** ./assets/javascript/modules/alerts.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_alerts_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_alerts.js */ "./assets/javascript/components/_alerts.js");
// alerts: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ alert: _components_alerts_js__WEBPACK_IMPORTED_MODULE_1__.PGS_alert });


/***/ },

/***/ "./assets/javascript/modules/core.js"
/*!*******************************************!*\
  !*** ./assets/javascript/modules/core.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _base_darkmode_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../base/_darkmode.js */ "./assets/javascript/base/_darkmode.js");
/* harmony import */ var _base_svg_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../base/_svg.js */ "./assets/javascript/base/_svg.js");
// always there, and published first: every page reads the theme and recolors its SVGs




_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ darkmode: _base_darkmode_js__WEBPACK_IMPORTED_MODULE_1__.PGS_darkmode, svg: _base_svg_js__WEBPACK_IMPORTED_MODULE_2__.PGS_svg });


/***/ },

/***/ "./assets/javascript/modules/dropdown.js"
/*!***********************************************!*\
  !*** ./assets/javascript/modules/dropdown.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_dropdown_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_dropdown.js */ "./assets/javascript/components/_dropdown.js");
// dropdown: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ dropdown: _components_dropdown_js__WEBPACK_IMPORTED_MODULE_1__.PGS_dropdown });


/***/ },

/***/ "./assets/javascript/modules/formAddon.js"
/*!************************************************!*\
  !*** ./assets/javascript/modules/formAddon.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_selectBox_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_selectBox.js */ "./assets/javascript/components/_selectBox.js");
// formAddon, the selectBox behind it: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ selectBox: _components_selectBox_js__WEBPACK_IMPORTED_MODULE_1__.PGS_selectBox });


/***/ },

/***/ "./assets/javascript/modules/formControls.js"
/*!***************************************************!*\
  !*** ./assets/javascript/modules/formControls.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_range_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_range.js */ "./assets/javascript/components/_range.js");
// formControls, the range behind it: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ range: _components_range_js__WEBPACK_IMPORTED_MODULE_1__.PGS_range });


/***/ },

/***/ "./assets/javascript/modules/formValidate.js"
/*!***************************************************!*\
  !*** ./assets/javascript/modules/formValidate.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _helper_formValidate_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../helper/_formValidate.js */ "./assets/javascript/helper/_formValidate.js");
// formValidate: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module and pgs.helper.formValidate is not there



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.helper.formValidate = _helper_formValidate_js__WEBPACK_IMPORTED_MODULE_1__.PGS_formValidate;


/***/ },

/***/ "./assets/javascript/modules/header.js"
/*!*********************************************!*\
  !*** ./assets/javascript/modules/header.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _layout_header_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../layout/_header.js */ "./assets/javascript/layout/_header.js");
// header: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ header: _layout_header_js__WEBPACK_IMPORTED_MODULE_1__.PGS_header });


/***/ },

/***/ "./assets/javascript/modules/listbox.js"
/*!**********************************************!*\
  !*** ./assets/javascript/modules/listbox.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_listbox_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_listbox.js */ "./assets/javascript/components/_listbox.js");
// listbox: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module. search and formAddon require it: they import the
// controller themselves, this file only publishes it as pgs.listbox



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ listbox: _components_listbox_js__WEBPACK_IMPORTED_MODULE_1__.PGS_listbox });


/***/ },

/***/ "./assets/javascript/modules/menu.js"
/*!*******************************************!*\
  !*** ./assets/javascript/modules/menu.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_menu.js */ "./assets/javascript/components/_menu.js");
// menu: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ menu: _components_menu_js__WEBPACK_IMPORTED_MODULE_1__.PGS_menu });


/***/ },

/***/ "./assets/javascript/modules/modal.js"
/*!********************************************!*\
  !*** ./assets/javascript/modules/modal.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_modal_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_modal.js */ "./assets/javascript/components/_modal.js");
// modal: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ modal: _components_modal_js__WEBPACK_IMPORTED_MODULE_1__.PGS_modal });


/***/ },

/***/ "./assets/javascript/modules/navSmart.js"
/*!***********************************************!*\
  !*** ./assets/javascript/modules/navSmart.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _layout_navSmart_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../layout/_navSmart.js */ "./assets/javascript/layout/_navSmart.js");
// navSmart: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ navSmart: _layout_navSmart_js__WEBPACK_IMPORTED_MODULE_1__.PGS_navSmart });


/***/ },

/***/ "./assets/javascript/modules/notification.js"
/*!***************************************************!*\
  !*** ./assets/javascript/modules/notification.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_notification_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_notification.js */ "./assets/javascript/components/_notification.js");
// notification: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ notification: _components_notification_js__WEBPACK_IMPORTED_MODULE_1__.PGS_notification });


/***/ },

/***/ "./assets/javascript/modules/pageNav.js"
/*!**********************************************!*\
  !*** ./assets/javascript/modules/pageNav.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_pageNav_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_pageNav.js */ "./assets/javascript/components/_pageNav.js");
// pageNav: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ pageNav: _components_pageNav_js__WEBPACK_IMPORTED_MODULE_1__.PGS_pageNav });


/***/ },

/***/ "./assets/javascript/modules/search.js"
/*!*********************************************!*\
  !*** ./assets/javascript/modules/search.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_search_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_search.js */ "./assets/javascript/components/_search.js");
// search: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ search: _components_search_js__WEBPACK_IMPORTED_MODULE_1__.PGS_search });


/***/ },

/***/ "./assets/javascript/modules/slides.js"
/*!*********************************************!*\
  !*** ./assets/javascript/modules/slides.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_slides_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_slides.js */ "./assets/javascript/components/_slides.js");
// slides: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ slides: _components_slides_js__WEBPACK_IMPORTED_MODULE_1__.PGS_slides });


/***/ },

/***/ "./assets/javascript/modules/stepTabs.js"
/*!***********************************************!*\
  !*** ./assets/javascript/modules/stepTabs.js ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_stepTabs_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_stepTabs.js */ "./assets/javascript/components/_stepTabs.js");
// stepTabs: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ stepTabs: _components_stepTabs_js__WEBPACK_IMPORTED_MODULE_1__.PGS_stepTabs });


/***/ },

/***/ "./assets/javascript/modules/summary.js"
/*!**********************************************!*\
  !*** ./assets/javascript/modules/summary.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_summary_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_summary.js */ "./assets/javascript/components/_summary.js");
// summary: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ summary: _components_summary_js__WEBPACK_IMPORTED_MODULE_1__.PGS_summary });


/***/ },

/***/ "./assets/javascript/modules/tabs.js"
/*!*******************************************!*\
  !*** ./assets/javascript/modules/tabs.js ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_tabs_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_tabs.js */ "./assets/javascript/components/_tabs.js");
// tabs: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ tabs: _components_tabs_js__WEBPACK_IMPORTED_MODULE_1__.PGS_tabs });


/***/ },

/***/ "./assets/javascript/modules/toast.js"
/*!********************************************!*\
  !*** ./assets/javascript/modules/toast.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _components_toast_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/_toast.js */ "./assets/javascript/components/_toast.js");
// toast: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the component is neither imported nor started



_pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs.registerModules({ toast: _components_toast_js__WEBPACK_IMPORTED_MODULE_1__.PGS_toast });


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!************************************!*\
  !*** ./assets/javascript/index.js ***!
  \************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   pgs: () => (/* reexport safe */ _pgs_js__WEBPACK_IMPORTED_MODULE_0__.pgs)
/* harmony export */ });
/* harmony import */ var _pgs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./_pgs.js */ "./assets/javascript/_pgs.js");
/* harmony import */ var _imports_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_imports.js */ "./assets/javascript/_imports.js");
//# PGS


//# MODULES
// _imports.js imports every module, each one starts itself on import, and publishes them on pgs


})();

/******/ 	return __webpack_exports__;
/******/ })()
;
});
//# sourceMappingURL=index.js.map