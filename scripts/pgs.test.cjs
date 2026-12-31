const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

// _pgs.js is an ES module that imports the helpers pgs.helper publishes; the vm runs it as a plain
// script, so the import lines go and the helpers are stand-ins (none of them is under test here,
// except the one that builds the TypeError, which keeps the voice the messages are written in). The
// names come from the import lines themselves, so there is no second list to keep in step
const pgsSource = read('assets/javascript/_pgs.js');
const importedHelpers = [...pgsSource.matchAll(/^import \{([^}]*)\} from/gm)]
    .flatMap(match => match[1].split(',').map(name => name.trim()).filter(Boolean));
const context = Object.fromEntries(importedHelpers.map(name => [name, () => {}]));
context.PGS_invalid = (scope, message) => new TypeError(`pgs.${scope}(): ${message}`);
vm.runInNewContext(pgsSource
    .replace(/^import .*\n/gm, '')
    .replace('export function pgs', 'function pgs'), context);
const { pgs } = context;

function element(attributes = {}, tagName = 'DIV') {
    const values = new Map(Object.entries(attributes));
    return {
        tagName,
        getAttribute: key => values.get(key) ?? null,
        setAttribute: (key, value) => values.set(key, String(value)),
        removeAttribute: key => values.delete(key),
        querySelector: () => null,
        querySelectorAll: () => [],
    };
}

test('the base api adds, removes, toggles and checks components only, keeping their brackets', () => {
    const el = element({ pgs: "button['btnMini' 'btnStrong'] flex['column']" });
    const api = pgs(el);
    assert.equal(api.contains('button'), true);
    assert.equal(api.contains('btnMini'), false);
    // a component already there keeps its bracket; a new one goes at the end, once
    api.add('itemCenter', 'button', 'itemCenter');
    assert.equal(api.value, "button['btnMini' 'btnStrong'] flex['column'] itemCenter");
    assert.equal(api.toggle('button', false), false);
    assert.equal(api.value, "flex['column'] itemCenter");
    assert.equal(api.toggle('button'), true);
    assert.equal(api.value, "flex['column'] itemCenter button");
    api.remove('flex', 'button');
    assert.equal(api.value, 'itemCenter');
    // add() returns the api, so the options of a new component follow in the same line
    api.add('button').option('button').add('btnMini', 'btnIconOnly');
    assert.equal(api.value, "itemCenter button['btnMini' 'btnIconOnly']");
});

test('a component name is a single word: an array, a space, a bracket or an empty name is a TypeError', () => {
    const api = pgs(element({ pgs: 'button' }));
    for (const call of [
        () => api.add("button['btnMini']"),
        () => api.add(['card', 'box']),
        () => api.add('card box'),
        () => api.add(''),
        () => api.add(null),
        () => api.remove("button['btnMini']"),
        () => api.toggle('card box'),
        () => api.contains("button['btnMini']"),
    ]) assert.throws(call, { name: 'TypeError' });
    assert.throws(() => api.add("button['btnMini']"), { message: /option\("button"\)\.add\("btnMini"\)/ });
    // the edges are trimmed, and no argument is no change
    api.add(' card ').add();
    assert.equal(api.value, 'button card');
});

test('option(component) writes the bracket of that component and of no other', () => {
    const el = element({ pgs: "button['btnPrimary'] modal['btnIconOnly'] flex['column']" });
    const button = pgs(el).option('button');

    assert.equal(button.contains('btnPrimary'), true);
    assert.equal(button.contains('btnIconOnly'), false);
    assert.deepEqual([...button.list()], ['btnPrimary']);

    // add merges without doubles; toggle twice gives back what was there
    button.add('btnMini', 'btnMini');
    assert.equal(el.getAttribute('pgs'), "button['btnPrimary' 'btnMini'] modal['btnIconOnly'] flex['column']");
    assert.equal(button.toggle('btnMini'), false);
    assert.equal(button.toggle('btnMini'), true);
    assert.equal(button.toggle('btnMini'), false);
    assert.equal(button.toggle('btnPrimary', true), true);
    assert.equal(el.getAttribute('pgs'), "button['btnPrimary'] modal['btnIconOnly'] flex['column']");

    // the last option gone leaves the bare component; the same option of another bracket stays
    button.add('btnIconOnly').remove('btnPrimary', 'btnIconOnly');
    assert.equal(el.getAttribute('pgs'), "button modal['btnIconOnly'] flex['column']");
    assert.deepEqual([...button.list()], []);
    assert.equal(el.getAttribute('pgs-data'), null);
});

test('option(component) on an element without the component: add is a TypeError, the rest change nothing', () => {
    const el = element({ pgs: 'card' });
    const button = pgs(el).option('button');
    assert.throws(() => button.add('btnMini'), { name: 'TypeError', message: /no button: add it first with pgs\(el\)\.add\("button"\)/ });
    assert.throws(() => button.toggle('btnMini'), { name: 'TypeError' });
    assert.equal(button.toggle('btnMini', false), false);
    assert.equal(button.contains('btnMini'), false);
    assert.deepEqual([...button.list()], []);
    button.remove('btnMini');
    assert.equal(el.getAttribute('pgs'), 'card');
});

test('option names the component, and an option is a single word', () => {
    const api = pgs(element({ pgs: 'button' }));
    for (const call of [
        () => api.option(),
        () => api.option("button['btnMini']"),
        () => api.option('button card'),
        () => api.option('button').add(['btnMini']),
        () => api.option('button').add('btnMini btnStrong'),
        () => api.option('button').add("'btnMini'"),
        () => api.option('button').contains(''),
    ]) assert.throws(call, { name: 'TypeError' });
    // there is no option without a component
    assert.equal(api.option.add, undefined);
    assert.equal(api.option.contains, undefined);
});

test('a list() is a copy: changing it leaves the element as it is', () => {
    const el = element({ pgs: "icon['icon-close']" });
    const list = pgs(el).option('icon').list();
    list.push('icon-moon');
    assert.equal(el.getAttribute('pgs'), "icon['icon-close']");
});

test('options and nested JSON in pgs-data survive updates of each other', () => {
    const payload = JSON.stringify({ nested: [[1, 2], { text: 'literal ] [ and "quotes"', path: 'a\\b' }] });
    const el = element({ pgs: "header['headerMain' 'headerScroll']", 'pgs-data': `config[${payload}] headerCompactFrom[600]` });
    const options = pgs(el).option('header');
    const data = pgs(el).data;
    data.setValueBrackets('headerCompactFrom', '800');
    assert.equal(data.getValueBrackets('config'), payload);
    assert.equal(data.getValueBrackets('headerCompactFrom'), '800');
    assert.equal(data.getValueBrackets('headerMain'), undefined);
    assert.equal(options.contains('headerScroll'), true);
    options.remove('headerMain');
    assert.equal(data.getValueBrackets('config'), payload);
    assert.equal(el.getAttribute('pgs'), "header['headerScroll']");
});

test('valued getters/setters use only pgs-data; the retired attribute is ignored', () => {
    const el = element({ pgs: "button['btnMini']", 'pgs-option': 'scroll config[old]' });
    const data = pgs(el).data;
    assert.equal(pgs(el).option('button').contains('scroll'), false);
    assert.equal(data.getValueBrackets('config'), undefined);
    data.setValueBrackets('config', '["nested", "]"]');
    assert.equal(data.getValueBrackets('config'), '["nested", "]"]');
    assert.equal(el.getAttribute('pgs-option'), 'scroll config[old]');
    assert.equal(el.getAttribute('pgs'), "button['btnMini']");
    data.setValueBrackets('empty');
    assert.equal(data.getValueBrackets('empty'), '');
});

test('data.value is a plain passthrough on pgs-data, never the pgs bracket', () => {
    const el = element({ pgs: "modal-dialog _dialog['dialogRight' 'dialogHistory']", 'pgs-data': 'modalContainerID[my dialog]' }, 'DIALOG');
    const data = pgs(el).data;
    assert.equal(data.value, 'modalContainerID[my dialog]');
    data.value = 'modalContainerID[other dialog] modalContainerPGS[header]';
    assert.equal(el.getAttribute('pgs'), "modal-dialog _dialog['dialogRight' 'dialogHistory']");
    assert.equal(data.getValueBrackets('modalContainerID'), 'other dialog');
    assert.deepEqual([...pgs(el).option('_dialog').list()], ['dialogRight', 'dialogHistory']);
    data.value = null;
    assert.equal(el.getAttribute('pgs-data'), null);
    assert.equal(data.value, null);
});

test('unmatched payload brackets do not yield a partial value', () => {
    const data = pgs(element({ 'pgs-data': 'broken[[1, 2]' })).data;
    assert.equal(data.getValueBrackets('broken'), undefined);
});

test('every flag of the CSS goes into the bracket it is given, never into pgs-data', () => {
    const css = read('dist/css/index.css');
    const flags = new Set([...css.matchAll(/\[pgs\*="'([^']+)'"\]/g)].map(match => match[1]));
    assert(flags.size > 100);
    for (const flag of flags) {
        const el = element({ pgs: 'owner' });
        pgs(el).option('owner').add(flag);
        assert.equal(el.getAttribute('pgs-data'), null, `${flag} must not be written to pgs-data`);
        assert.equal(el.getAttribute('pgs'), `owner['${flag}']`, `${flag} must land in the bracket named`);
    }
});

test('tabsHistory is genuine pgs-data: bare via data.value, or with its optional payload', () => {
    const el = element();
    const data = pgs(el).data;
    data.value = 'tabsHistory';
    assert.equal(el.getAttribute('pgs-data'), 'tabsHistory');
    assert.equal(el.getAttribute('pgs'), null);
    data.setValueBrackets('tabsHistory', 'docs');
    assert.equal(el.getAttribute('pgs-data'), 'tabsHistory[docs]');
    data.value = null;
    assert.equal(el.getAttribute('pgs-data'), null);
});

test('state.remove and state.toggle leave no empty pgs-state attribute', () => {
    const el = element({ 'pgs-state': 'open active' });
    const state = pgs(el).state;
    state.remove('open');
    assert.equal(el.getAttribute('pgs-state'), 'active');
    state.remove('active');
    assert.equal(el.getAttribute('pgs-state'), null);

    state.toggle('open');
    assert.equal(el.getAttribute('pgs-state'), 'open');
    assert.equal(state.toggle('open'), false);
    assert.equal(el.getAttribute('pgs-state'), null);

    state.add('open');
    state.toggle('open', false);
    assert.equal(el.getAttribute('pgs-state'), null);
});

test('a state is a single word, and state is no longer callable', () => {
    const state = pgs(element()).state;
    assert.equal(typeof state, 'object');
    for (const call of [() => state.add(['open']), () => state.add('open active'), () => state.toggle(''), () => state.contains(null)]) {
        assert.throws(call, { name: 'TypeError' });
    }
    state.add('open', 'active');
    assert.equal(state.value, 'open active');
});

test('invalid input to the pgs core throws a TypeError in the library voice', () => {
    assert.throws(() => pgs(null), { name: 'TypeError', message: /^pgs\.pgs\(\): root is required/ });
    assert.throws(() => pgs({}), { name: 'TypeError', message: /^pgs\.pgs\(\): root must support/ });
    assert.throws(() => pgs.registerModules({ helper: {} }), { name: 'TypeError', message: /^pgs\.registerModules\(\): "helper" is already defined/ });
});

//= VITE PLUGIN
// the plugin is an ES module in a package with no "type": the vm runs it as a plain script
function loadVitePlugin() {
    const source = read('plugins/vite-plugin-pgs.js').replace('export default function pgsVite', 'function pgsVite');
    return vm.runInNewContext(`${source}\npgsVite`, {});
}

// the part of pageNav that needs no page: how a hash is matched to a name, and which links it marks
const pageNavUtil = (() => {
    const source = read('assets/javascript/components/_pageNav.js');
    const start = source.indexOf('const pageNavUtil = {');
    const end = source.indexOf('\n};\n', start);
    assert(start >= 0 && end > start, 'pageNavUtil is a plain object of _pageNav.js');
    return vm.runInNewContext(`${source.slice(start, end)}\n}; pageNavUtil`);
})();

test('pageNav matches a hash to a name by whole segments, the longest first', () => {
    const names = ['docs', 'docs/api', '/settings'];
    assert.equal(pageNavUtil.match('docs', names, false), 'docs');
    assert.equal(pageNavUtil.match('docs/x', names, false), null);
    assert.equal(pageNavUtil.match('docs/x', names, true), 'docs');
    assert.equal(pageNavUtil.match('docs/api/x', names, true), 'docs/api');
    assert.equal(pageNavUtil.match('docsearch', names, true), null);
    assert.equal(pageNavUtil.match('/planner', [...names, ''], true), null);
});

test('pageNav gives what follows the name decoded, and a wrong escape as it is', () => {
    const rest = (...args) => [...pageNavUtil.restOf(...args)];
    assert.deepEqual(rest('docs/a%20b/c', 'docs'), ['a b', 'c']);
    assert.deepEqual(rest('docs/%E0%A4', 'docs'), ['%E0%A4']);
    assert.deepEqual(rest('docs', 'docs'), []);
    assert.deepEqual(rest('', 'docs'), []);
    assert.deepEqual(rest('docs/x', null), []);
});

test('pageNav marks the link of the page and the ones it lies under', () => {
    assert.equal(pageNavUtil.currentOf('/planner/reminders', '/planner/reminders'), 'page');
    assert.equal(pageNavUtil.currentOf('/planner', '/planner/reminders'), 'true');
    assert.equal(pageNavUtil.currentOf('/plan', '/planner/reminders'), null);
    // href="#" is no name: it does not stand for every address that starts with /
    assert.equal(pageNavUtil.currentOf('', '/planner'), null);
    assert.equal(pageNavUtil.currentOf(null, '/planner'), null);
});

test('the vite plugin renames pgsHtml only where it is a JSX attribute', () => {
    const plugin = loadVitePlugin()();
    const run = (code, id = 'App.tsx') => plugin.transform(code, id)?.code ?? code;

    assert.equal(run('<div pgsHtml="card">x</div>'), '<div pgs="card">x</div>');
    assert.equal(run('<Button\n  type="submit"\n  pgsHtml = "button[\'btnMini\']"\n/>'), '<Button\n  type="submit"\n  pgs = "button[\'btnMini\']"\n/>');
    assert.equal(run('<a {...props} pgsHtml={value} href="#">'), '<a {...props} pgs={value} href="#">');
    assert.equal(run('<input disabled pgsHtml="field" />'), '<input disabled pgs="field" />');

    // code is left alone: destructuring defaults, parameters, declarations, properties, comparisons, arrows
    const code = [
        'const { pgsHtml = "" } = props;',
        'function Card({ a, pgsHtml = "x" }) {}',
        'const f = (pgsHtml = 1) => pgsHtml;',
        'let pgsHtml = 1;',
        'var pgsHtml = 2;',
        'props.pgsHtml = 3;',
        'if (pgsHtml == 1 || pgsHtml === 2) {}',
        'const g = pgsHtml => pgsHtml;',
        '// pgsHtml = 4',
        'const other_pgsHtml = 5;',
    ].join('\n');
    assert.equal(plugin.transform(code, 'App.jsx'), null);
});

test('the vite plugin takes ids with a query string and skips other files', () => {
    const plugin = loadVitePlugin()();
    assert.equal(plugin.transform('<p pgsHtml="x" />', '/src/App.tsx?v=abc123').code, '<p pgs="x" />');
    assert.equal(plugin.transform('<p pgsHtml="x" />', '/src/App.jsx?import&t=1').code, '<p pgs="x" />');
    assert.equal(plugin.transform('<p pgsHtml="x" />', '/src/App.ts'), null);
    assert.equal(plugin.transform('<p pgsHtml="x" />', '/src/App.tsx.map'), null);
    assert.equal(plugin.transform('<p pgs="x" />', 'App.tsx'), null);
});

//= DECLARATIONS
// every helper and module the library publishes has to be declared, and nothing declared may be missing
function objectKeys(source, opener) {
    const start = source.indexOf(opener);
    assert.notEqual(start, -1, `${opener} not found`);
    const open = source.indexOf('{', start);
    let depth = 0;
    let end = open;
    for (; end < source.length; end++) {
        if (source[end] === '{') depth++;
        if (source[end] === '}' && --depth === 0) break;
    }
    return [...source.slice(open + 1, end).matchAll(/(?:^|,)\s*([A-Za-z_$][\w$]*)\s*[:,(]/gm)].map(match => match[1]);
}

function interfaceMembers(source, name) {
    const start = source.indexOf(`interface ${name} {`);
    assert.notEqual(start, -1, `interface ${name} not found`);
    const open = source.indexOf('{', start);
    let depth = 0;
    let end = open;
    for (; end < source.length; end++) {
        if (source[end] === '{') depth++;
        if (source[end] === '}' && --depth === 0) break;
    }
    // the members at the top level of the interface only: what is nested in a signature is not one
    const members = [];
    let nesting = 0;
    for (const line of source.slice(open + 1, end).split('\n')) {
        const match = nesting === 0 && line.match(/^\s*([A-Za-z_$][\w$]*)\??\s*[:(<]/);
        if (match) members.push(match[1]);
        for (const char of line) {
            if ('{(['.includes(char)) nesting++;
            if ('})]'.includes(char)) nesting--;
        }
    }
    return members;
}

// _imports.js and the file of each module it imports (assets/javascript/modules/), where they are published
function moduleSources() {
    const dir = 'assets/javascript/modules';
    return [read('assets/javascript/_imports.js'), ...fs.readdirSync(path.join(root, dir)).map(file => read(`${dir}/${file}`))];
}

test('dist/index.d.ts declares every helper pgs.helper has', () => {
    const declared = read('dist/index.d.ts');
    const published = [
        ...objectKeys(read('assets/javascript/_pgs.js'), 'pgs.helper = '),
        ...moduleSources().flatMap(source => [...source.matchAll(/pgs\.helper\.(\w+) = /g)].map(match => match[1])),
    ].sort();
    const typed = interfaceMembers(declared, 'PgsHelper').sort();
    assert(published.length >= 12);
    assert.deepEqual(typed, published);
});

test('dist/index.d.ts declares every module registerModules registers', () => {
    const declared = read('dist/index.d.ts');
    const registered = moduleSources()
        .filter(source => source.includes('pgs.registerModules('))
        .flatMap(source => objectKeys(source, 'pgs.registerModules('))
        .sort();
    const typed = interfaceMembers(declared, 'PgsFunction').filter(name => !['registerModules', 'helper'].includes(name)).sort();
    assert(registered.length >= 15);
    assert.deepEqual(typed, registered);
});

//= MODULES
// assets/modules.json is what a project can leave out (features, page, components) and what it cannot (essential):
// index.scss, _imports.js and the files under assets/javascript/modules/ have to agree with it, or an
// excluded part would stay (or a kept one go)
const MANIFEST = JSON.parse(read('assets/modules.json'));
const SECTIONS = ['features', 'page', 'components'];
const MODULES = Object.assign({}, ...SECTIONS.map(section => MANIFEST[section]));
const scssFile = name => path.join(root, 'assets/scss', path.dirname(name), `_${path.basename(name)}.scss`);

test('assets/modules.json agrees with index.scss and _imports.js', () => {
    const scss = read('assets/scss/index.scss');
    const imports = read('assets/javascript/_imports.js');
    const jsFiles = fs.readdirSync(path.join(root, 'assets/javascript/modules')).map(file => file.replace(/\.js$/, ''));

    // a name is in one list only, and each list keeps its own folder
    const names = [...Object.keys(MANIFEST.essential), ...Object.keys(MODULES)];
    assert.equal(new Set(names).size, names.length, 'a name is in more than one list');

    for (const [name, part] of Object.entries(MANIFEST.essential)) {
        assert(part.scss.startsWith('essential/'), `${name}: an essential part lives in essential/`);
        assert(fs.existsSync(scssFile(part.scss)), `${part.scss} not found`);
        assert(scss.includes(`\n@include loader.load("${part.scss}");`), `index.scss does not always load ${part.scss}`);
        assert(!scss.includes(`pgs-module("${name}")`), `index.scss gates the essential ${name}`);
        assert(!part.js && !part.requires, `${name}: an essential part has no js and requires nothing`);
    }

    for (const section of SECTIONS) {
        for (const [name, part] of Object.entries(MANIFEST[section])) {
            assert(part.scss || part.js, `${name} has neither scss nor js`);
            if (part.scss) {
                assert(part.scss.startsWith(`${section}/`), `${name}: a part of ${section} lives in ${section}/`);
                assert(fs.existsSync(scssFile(part.scss)), `${part.scss} not found`);
                assert(scss.includes(`@if pgs-module("${name}") { @include loader.load("${part.scss}"); }`), `index.scss does not gate ${part.scss} on ${name}`);
            }
            if (part.js) assert(jsFiles.includes(part.js), `assets/javascript/modules/${part.js}.js not found`);
            for (const needed of part.requires ?? []) {
                assert(MODULES[needed], `${name} requires ${needed}, which is not a part a project can leave out`);
            }
        }
    }

    // every scss file index.scss gates is a part, and every module file is imported and is a part
    for (const [, name] of scss.matchAll(/pgs-module\("([^"]+)"\)/g)) assert(MODULES[name], `index.scss gates an unknown ${name}`);
    const declaredJs = Object.values(MODULES).map(part => part.js).filter(Boolean);
    for (const file of jsFiles) {
        assert(imports.includes(`import "./modules/${file}.js";`), `_imports.js does not import modules/${file}.js`);
        assert(declaredJs.includes(file), `modules/${file}.js is not in assets/modules.json`);
    }
});

// a part names at its top the parts it is built on (loader.load, see _loader.scss): the same list as its requires,
// less the parts with no SCSS, and each of them is loaded before it in index.scss, so the line loads nothing and
// the order of the CSS stays the one of index.scss
test('the SCSS of a part loads the parts of its requires, which index.scss loads before it', () => {
    const scss = read('assets/scss/index.scss');
    const position = file => scss.indexOf(`loader.load("${file}")`);
    for (const [name, part] of Object.entries(MODULES)) {
        if (!part.scss) continue;
        const source = read(path.relative(root, scssFile(part.scss)));
        const loads = [...source.matchAll(/^@include loader\.load\("([^"]+)"\);/gm)].map(match => match[1]).sort();
        const required = (part.requires ?? []).filter(needed => MODULES[needed].scss).map(needed => MODULES[needed].scss).sort();
        assert.deepEqual(loads, required, `${part.scss}: its loader.load lines and its requires in assets/modules.json`);
        for (const file of loads) assert(position(file) < position(part.scss), `index.scss loads ${file} after ${part.scss}, which needs it`);
    }
    assert(!/meta\.load-css\("(features|components|page|essential)\//.test(scss), 'index.scss loads a part past loader.load');
});

test('mypgs.config.example.json is up to date with assets/modules.json', () => {
    const { exampleConfig } = require('../plugins/build.cjs');
    assert.equal(read('mypgs.config.example.json'), exampleConfig(), 'run npm run config:example');
});

test('the welcome guide shows every part of assets/modules.json, in its order', () => {
    const welcome = read('reference/html/guides/welcome.html');
    const example = welcome.match(/<code class="language-json">([\s\S]*?)<\/code>/);
    assert(example, 'the example mypgs.config.json is not there');
    const decoded = example[1].replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const shown = JSON.parse(decoded);
    for (const section of SECTIONS) assert.deepEqual(Object.keys(shown[section]), Object.keys(MANIFEST[section]), `the ${section} of the welcome guide`);
});

// the JavaScript of a part builds markup with the tokens of other parts (the listbox of a search, the alerts of a
// toast): each of those parts has to be in its requires, or a project that turns the part on would get markup
// with no style. The owner of a token is the reference file that documents it (@pgs, @pgs-generated)
test('the requires of a part cover the tokens its JavaScript builds', () => {
    const owners = new Map();
    const folders = { essential: 'essential', features: 'features', page: 'page', components: 'components' };
    for (const [folder] of Object.entries(folders)) {
        for (const file of fs.readdirSync(path.join(root, 'reference/html', folder))) {
            const name = file.replace(/\.html$/, '');
            const text = read(`reference/html/${folder}/${file}`);
            for (const section of text.matchAll(/@pgs(?:-generated)?\n([\s\S]*?)(?:\n \*\n|\n \*\/)/g)) {
                for (const [, token] of section[1].matchAll(/^ \* - ([\w-]+):/gm)) if (!owners.has(token)) owners.set(token, name);
            }
        }
    }
    const ownerOf = token => {
        for (let current = token; current; current = current.includes('-') ? current.slice(0, current.lastIndexOf('-')) : '') {
            if (owners.has(current)) return owners.get(current);
        }
        return null;
    };

    // a module file and every file it imports, past _pgs.js
    const sourcesOf = file => {
        const seen = new Set();
        const visit = current => {
            if (seen.has(current) || current.endsWith('/_pgs.js')) return;
            seen.add(current);
            for (const [, relative] of read(current).matchAll(/^import [^;]*? from "(\.[^"]+)";/gm)) {
                visit(path.posix.join(path.posix.dirname(current), relative));
            }
        };
        visit(file);
        return [...seen].map(read).join('\n');
    };

    const needsOf = name => {
        const needs = new Set([name]);
        const add = current => (MODULES[current].requires ?? []).forEach(needed => { if (!needs.has(needed)) { needs.add(needed); add(needed); } });
        add(name);
        return needs;
    };

    const missing = [];
    for (const [name, part] of Object.entries(MODULES)) {
        if (!part.js) continue;
        // not the comments, nor the messages that tell the author what to write (warn, invalid)
        const source = sourcesOf(`assets/javascript/modules/${part.js}.js`)
            .split('\n').filter(line => !/^\s*\/\/|\.(warn|invalid)\(/.test(line)).join('\n');
        const tokens = new Set();
        for (const [, args] of source.matchAll(/pgs\([^()]*\)\.add\(([^)]*)\)/g)) for (const [, token] of args.matchAll(/"([\w-]+)"/g)) tokens.add(token);
        for (const [, token] of source.matchAll(/pgs=\\?["']([\w-]+)/g)) tokens.add(token);

        const needs = needsOf(name);
        for (const token of tokens) {
            const owner = ownerOf(token) ?? ownerOf(token.replace(/^_/, ''));
            if (owner && MODULES[owner] && !needs.has(owner)) missing.push(`${name} builds ${token} (${owner})`);
        }
    }
    assert.deepEqual(missing, [], 'add the owner to the requires of the part in assets/modules.json');
});

test('mypgs/build includes the parts that are on and what they require', () => {
    const os = require('node:os');
    const { pgsModules, modules, essential } = require('../plugins/build.cjs');
    const all = Object.keys(modules);
    const config = content => {
        const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'mypgs-')), 'mypgs.config.json');
        fs.writeFileSync(file, typeof content === 'string' ? content : JSON.stringify(content));
        return file;
    };

    // no config: every part is in; the essential ones are never parts
    const none = pgsModules({ config: path.join(root, 'no-such-config.json'), warn: false });
    assert.deepEqual(none.include, all);
    assert.equal(none.sass, '$pgs-exclude: ();\n');
    assert.deepEqual(none.alias, {});
    assert.deepEqual(none.essential, Object.keys(essential));
    assert(!all.includes('button') && !all.includes('icon'));

    // true is in, false and missing are out, a component added later too
    const some = pgsModules({ config: config({ page: { header: true, footer: false }, components: { modal: true, slides: false } }), warn: false });
    assert.deepEqual(some.include, ['header', 'modal']);
    assert.equal(some.exclude.length, all.length - 2);
    assert(some.sass.includes('slides') && some.sass.includes('footer') && !some.sass.includes('modal'));
    assert(Object.keys(some.alias).some(file => file.endsWith('/slides.js')));
    assert(!Object.keys(some.alias).some(file => file.endsWith('/modal.js')));

    // a chain: formValidate brings toast, which brings alerts; the order is the one of assets/modules.json
    assert.deepEqual(pgsModules({ config: config({ components: { formValidate: true } }), warn: false }).include, ['toast', 'alerts', 'formValidate']);

    // the features are parts like the others: darkmode on, svg off leaves modules/svg.js out
    const features = pgsModules({ config: config({ features: { darkmode: true, svg: false } }), warn: false });
    assert.deepEqual(features.include, ['darkmode']);
    assert(Object.keys(features.alias).some(file => file.endsWith('/modules/svg.js')));
    assert(!Object.keys(features.alias).some(file => file.endsWith('/modules/darkmode.js')));

    // an essential part written in the file is ignored; $ keys are comments
    assert.deepEqual(pgsModules({ config: config({ $comment: 'x', components: { button: false, card: true } }), warn: false }).include, ['card']);

    // an empty file keeps only what is always there
    assert.deepEqual(pgsModules({ config: config({}), warn: false }).exclude, all);

    // the list form, for a script
    assert.deepEqual(pgsModules({ include: ['search'], warn: false }).include, ['search', 'listbox']);

    assert.throws(() => pgsModules({ config: config({ components: { slide: true } }) }), /unknown in "components": slide/);
    assert.throws(() => pgsModules({ config: config({ components: { header: true } }) }), /"header" goes under "page"/);
    assert.throws(() => pgsModules({ config: config({ components: { darkmode: true } }) }), /"darkmode" goes under "features"/);
    assert.throws(() => pgsModules({ config: config({ components: { card: 'true' } }) }), /must be true or false/);
    assert.throws(() => pgsModules({ config: config({ include: ['card'] }) }), /"include" and "exclude" are not read/);
    assert.throws(() => pgsModules({ config: config({ layout: {} }) }), /unknown layout/);
    assert.throws(() => pgsModules({ config: config('{ nope') }), /is not valid JSON/);
    assert.throws(() => pgsModules({ include: ['slide'] }), /unknown in include: slide/);
});
