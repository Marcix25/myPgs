// mypgs/build: puts in a project's bundle only the parts of mypgs it uses, set in a mypgs.config.json next to
// its build config, each part true or false under its section:
//
//     {
//         "features": { "darkmode": true, "svg": false },
//         "page": { "header": true, "footer": true, "pageShell": false, "navSmart": false },
//         "components": { "accordion": true, "modal": true, "slides": false }
//     }
//
// The names are those of the features, page and components of assets/modules.json; mypgs.config.example.json, at the
// root of the package, has all of them, in the order they were added, to copy and trim. A part that is false or
// missing is left out, so a component added to the library later stays out of the project until it is set to
// true. What a part that is on needs (the alerts of a toast, the listbox of a search) is added, with a message.
// The essential parts (button, icon), the base, the patterns and the layout utilities are always in: they are
// not in the file, and an essential one written there is ignored, with a message. Keys starting with $ are
// comments. pgsModules() returns what the build needs:
//   - sass: the line to prepend to the SCSS entry (sass-loader additionalData), which sets $pgs-exclude
//   - alias: the resolve.alias of webpack, which turns the JavaScript of each part left out into an empty module
//   - vite(): the same for Vite, as a plugin
// Without a mypgs.config.json every part is in.

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const MANIFEST = require("../assets/modules.json");
const SECTIONS = ["features", "page", "components"];
const ESSENTIAL = MANIFEST.essential;
// every part a project can leave out, features first, then page, each in the order it was added
const MODULES = Object.assign({}, ...SECTIONS.map(section => MANIFEST[section]));
const PREFIX = "[mypgs]";
// parts taken out of the library: a config that still names one is told what replaces it
const REMOVED = {
    notification: "notification was removed: a message that goes away is a toast, a panel of messages is a modal with alert cards (see migration.md)",
    summary: "summary was removed: text that opens on a click is an accordion (see migration.md)"
};

// the parts set to true, or null for all of them
function readConfig(file, { warn = true } = {}) {
    if (!fs.existsSync(file)) return null;

    let config;
    try {
        config = JSON.parse(fs.readFileSync(file, "utf8"));
    } catch (error) {
        throw new Error(`${PREFIX} ${file} is not valid JSON: ${error.message}`);
    }

    if ("include" in config || "exclude" in config) {
        throw new Error(`${PREFIX} ${file}: "include" and "exclude" are not read any more. Set each part true or false under "features", "page" and "components", as in mypgs.config.example.json`);
    }

    const unknownSections = Object.keys(config).filter(key => !key.startsWith("$") && !SECTIONS.includes(key));
    if (unknownSections.length) {
        throw new Error(`${PREFIX} ${file}: unknown ${unknownSections.join(", ")}. The sections are: ${SECTIONS.join(", ")}`);
    }

    const on = [];
    for (const section of SECTIONS) {
        const parts = config[section] ?? {};
        if (typeof parts !== "object" || Array.isArray(parts)) {
            throw new Error(`${PREFIX} ${file}: "${section}" must be an object of names set to true or false`);
        }

        for (const [name, value] of Object.entries(parts)) {
            if (name.startsWith("$")) continue;
            if (ESSENTIAL[name]) {
                if (warn) console.warn(`${PREFIX} "${name}" is essential: it is always in, whatever ${file} says`);
                continue;
            }
            if (REMOVED[name]) throw new Error(`${PREFIX} ${file}: ${REMOVED[name]}. Delete "${name}" from "${section}"`);
            if (!MANIFEST[section][name]) {
                const other = SECTIONS.find(other => MANIFEST[other][name]);
                throw new Error(other
                    ? `${PREFIX} ${file}: "${name}" goes under "${other}", not "${section}"`
                    : `${PREFIX} ${file}: unknown in "${section}": ${name}. The names are: ${Object.keys(MANIFEST[section]).join(", ")}`);
            }
            if (typeof value !== "boolean") {
                throw new Error(`${PREFIX} ${file}: "${name}" must be true or false, not ${JSON.stringify(value)}`);
            }
            if (value) on.push(name);
        }
    }

    return on;
}

// the parts in the bundle: the ones that are on and what they require (directly or through another one)
function resolveInclude(requested, { warn = true } = {}) {
    const unknown = requested.filter(name => !MODULES[name] && !ESSENTIAL[name]);
    if (unknown.length) {
        throw new Error(`${PREFIX} unknown in include: ${unknown.join(", ")}. The names are: ${Object.keys(MODULES).join(", ")}`);
    }

    const included = new Set(requested.filter(name => MODULES[name]));
    const addedBy = new Map();
    const add = name => {
        for (const needed of MODULES[name].requires ?? []) {
            if (included.has(needed)) continue;
            included.add(needed);
            addedBy.set(needed, name);
            add(needed);
        }
    };
    [...included].forEach(add);

    if (warn) addedBy.forEach((by, name) => console.warn(`${PREFIX} "${name}" is included: "${by}" requires it`));

    return Object.keys(MODULES).filter(name => included.has(name));
}

// include: the names to turn on, in place of the file (a list, as from a script); null for every part
function pgsModules({ config = path.resolve(process.cwd(), "mypgs.config.json"), include, warn = true } = {}) {
    const requested = include !== undefined ? include : readConfig(config, { warn });
    const included = requested === null ? Object.keys(MODULES) : resolveInclude(requested, { warn });
    const excluded = Object.keys(MODULES).filter(name => !included.includes(name));

    // the real paths: a project that links mypgs (npm link, file:) resolves it there, past node_modules
    const realRoot = fs.realpathSync(ROOT);
    const jsFiles = excluded
        .filter(name => MODULES[name].js)
        .map(name => path.join(realRoot, "assets/javascript/modules", `${MODULES[name].js}.js`));

    const alias = Object.fromEntries(jsFiles.map(file => [file, false]));
    const sass = `$pgs-exclude: (${excluded.join(", ")}${excluded.length === 1 ? "," : ""});\n`;

    const EMPTY = "\0mypgs-excluded";
    const vite = () => ({
        name: "vite-plugin-pgs-modules",
        enforce: "pre",
        async resolveId(source, importer, options) {
            if (!importer || !source.startsWith(".") || !source.includes("modules/")) return null;
            const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
            if (!resolved) return null;
            const file = fs.realpathSync(resolved.id.split("?")[0]);
            return jsFiles.includes(file) ? EMPTY : null;
        },
        load(id) {
            return id === EMPTY ? "export {};" : null;
        },
    });

    return { include: included, exclude: excluded, essential: Object.keys(ESSENTIAL), sass, alias, vite };
}

// the content of mypgs.config.example.json: every part on, in the order of assets/modules.json
function exampleConfig() {
    const example = {
        $comment: "Copy as mypgs.config.json and set to false what the project does not use; a part that is false or missing is left out, a new part of the library is added at the end of its section. Always in, not listed: the essential parts (" + Object.keys(ESSENTIAL).join(", ") + "), the base and the layout utilities. See the README of mypgs.",
    };
    for (const section of SECTIONS) example[section] = Object.fromEntries(Object.keys(MANIFEST[section]).map(name => [name, true]));
    return `${JSON.stringify(example, null, 4)}\n`;
}

module.exports = { pgsModules, modules: MODULES, essential: ESSENTIAL, exampleConfig };
