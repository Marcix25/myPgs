#!/usr/bin/env node

"use strict";

const fs = require("fs");
const path = require("path");
const { findMatchingBracket, tokenizeOptions, extractAttributes } = require("./pgs-attributes.js");

// options the stylesheet supports and the reference deliberately does not document yet: the check below
// demands a @pgs-options line for every supported option, and these are the ones left out on purpose.
// iconDuo: the two-layer glyph logic stays in the icon component and in the myIcons pack, but no glyph of
// the pack is shown with it until the duo set is ready
const WITHHELD_OPTIONS = new Set(["iconDuo"]);

const PROJECT_ROOT = path.resolve(__dirname, "..");
const REFERENCE_ROOT = path.join(PROJECT_ROOT, "reference", "html");
const DOCS_ROOT = path.join(PROJECT_ROOT, "docs");
const MANAGED_DOC_DIRECTORIES = ["base", "features", "essential", "components", "layout", "page", "patterns", "helper"]
    .map(directory => path.join(DOCS_ROOT, directory));
const SOURCE_ROOTS = [
    path.join(PROJECT_ROOT, "assets", "javascript"),
    path.join(PROJECT_ROOT, "assets", "scss"),
];

const TAG_ORDER = ["title", "description", "pgs", "pgs-generated", "pgs-options", "pgs-data", "pgs-state", "api", "related", "return"];
const LIST_TAGS = new Set(["pgs", "pgs-generated", "pgs-options", "pgs-data", "pgs-state", "api", "related"]);
const REQUIRED_TAGS = ["title", "description", "pgs"];
// a helper (reference/html/helper/*.html) documents a JavaScript utility, not markup a component
// owns: it may touch no pgs token of its own at all, so @api carries the weight @pgs carries
// everywhere else, and @pgs is optional there instead of required
const HELPER_REQUIRED_TAGS = ["title", "description", "api"];
const GENERATED_MARKER = /^<!-- Automatically generated from ((?:reference|templates)\/html\/.+\.html)\. Edit \1 and run npm run docs:generate again\. -->$/;

function toPosix(value) {
    return value.split(path.sep).join("/");
}

function relativeToProject(value) {
    return toPosix(path.relative(PROJECT_ROOT, value));
}

function getOutputPath(template) {
    const relativeTemplate = path.relative(REFERENCE_ROOT, template);
    return path.join(DOCS_ROOT, relativeTemplate.replace(/\.html$/i, ".md"));
}

function normalizeEol(value) {
    return value.replace(/\r\n?/g, "\n");
}

function walkFiles(root, predicate) {
    if (!fs.existsSync(root)) return [];

    const files = [];
    const visit = directory => {
        fs.readdirSync(directory, { withFileTypes: true })
            .sort((a, b) => a.name.localeCompare(b.name, "en"))
            .forEach(entry => {
                const absolute = path.join(directory, entry.name);
                if (entry.isDirectory()) visit(absolute);
                else if (entry.isFile() && predicate(absolute)) files.push(absolute);
            });
    };

    visit(root);
    return files.sort((a, b) => toPosix(a).localeCompare(toPosix(b), "en"));
}

function createError(file, message, suggestion, section, value) {
    return { file, message, suggestion, section, value };
}

function parseDocumentationBlock(file, source) {
    const errors = [];
    const relativeFile = relativeToProject(file);
    const hasBom = source.charCodeAt(0) === 0xFEFF;
    const content = hasBom ? source.slice(1) : source;
    const blockPattern = /\/\*\*[\s\S]*?\*\//g;
    const taggedBlocks = [...content.matchAll(blockPattern)]
        .filter(match => /@(title|description|pgs(?:-options|-data|-state)?|api|related|return)\b/.test(match[0]));
    const initialHtmlComment = content.match(/^<!--[\t\r\n ]*(\/\*\*[\s\S]*?\*\/)[\t\r\n ]*-->/);

    if (taggedBlocks.length === 0) {
        errors.push(createError(relativeFile, "Missing the initial structured comment.", "Add a <!-- /** ... */ --> block as the first content of the file."));
        return { errors };
    }

    if (taggedBlocks.length > 1) {
        errors.push(createError(relativeFile, `Found ${taggedBlocks.length} structured comments.`, "Keep a single initial documentation block."));
    }

    const first = taggedBlocks[0];
    const hasValidHtmlWrapper = initialHtmlComment && initialHtmlComment[1] === first[0];
    if (!hasValidHtmlWrapper) {
        errors.push(createError(
            relativeFile,
            "The structured comment is not a valid initial HTML comment.",
            "Place it at the start and wrap the /** ... */ block between <!-- and -->, so the browser does not show it on the page.",
        ));
    }

    const lines = normalizeEol(first[0]).split("\n");
    if (lines[0].trim() !== "/**" || lines.at(-1).trim() !== "*/") {
        errors.push(createError(relativeFile, "Invalid delimiters for the structured comment.", "Put /** on one line and */ on a separate line."));
        return { errors };
    }

    const bodyLines = [];
    for (let index = 1; index < lines.length - 1; index += 1) {
        const match = lines[index].match(/^\s*\*(?: ?(.*))?$/);
        if (!match) {
            errors.push(createError(relativeFile, `Line ${index + 1} of the comment is invalid.`, "Prefix every inner line with *.", "comment"));
            continue;
        }
        bodyLines.push(match[1] || "");
    }

    const data = {
        title: "",
        description: "",
        pgs: [],
        "pgs-generated": [],
        "pgs-options": [],
        "pgs-data": [],
        "pgs-state": [],
        api: [],
        related: [],
        return: "",
    };
    const seenTags = new Set();
    let activeTag = null;
    let previousOrder = -1;

    bodyLines.forEach((rawLine, lineIndex) => {
        const line = rawLine.trim();
        if (!line) return;

        const tagMatch = line.match(/^@([a-z-]+)(?:\s+(.*))?$/);
        if (tagMatch) {
            const tag = tagMatch[1];
            const value = (tagMatch[2] || "").trim();
            const order = TAG_ORDER.indexOf(tag);

            if (order === -1) {
                errors.push(createError(relativeFile, `Unknown tag @${tag}.`, "Use only the tags the format provides.", `@${tag}`));
                activeTag = null;
                return;
            }
            if (seenTags.has(tag)) {
                errors.push(createError(relativeFile, `Duplicate section @${tag}.`, "Keep a single section per tag.", `@${tag}`));
            }
            if (order < previousOrder) {
                errors.push(createError(relativeFile, `Section @${tag} breaks the canonical order.`, `Use the order: ${TAG_ORDER.map(item => `@${item}`).join(", ")}.`, `@${tag}`));
            }

            seenTags.add(tag);
            previousOrder = Math.max(previousOrder, order);
            activeTag = tag;

            if (LIST_TAGS.has(tag)) {
                if (value) errors.push(createError(relativeFile, `Section @${tag} must start on a line with no content.`, "Move the entries to the following lines in the format - value: description.", `@${tag}`));
            } else {
                if (!value) errors.push(createError(relativeFile, `The tag @${tag} is empty.`, "Add the text on the same line as the tag.", `@${tag}`));
                data[tag] = value;
                activeTag = null;
            }
            return;
        }

        if (!activeTag || !LIST_TAGS.has(activeTag)) {
            errors.push(createError(relativeFile, `Content not attached to a tag at line ${lineIndex + 2}.`, "Put the content in a recognized section."));
            return;
        }

        const itemMatch = line.match(/^-\s+([^:]+):\s+(.+)$/);
        if (!itemMatch) {
            errors.push(createError(relativeFile, `Invalid entry in section @${activeTag}: "${line}".`, "Use the format - value: description.", `@${activeTag}`));
            return;
        }

        const key = itemMatch[1].trim();
        const description = itemMatch[2].trim();
        if (!key || !description) {
            errors.push(createError(relativeFile, `Incomplete entry in section @${activeTag}.`, "Give both the value and the description.", `@${activeTag}`, key));
            return;
        }
        if (data[activeTag].some(item => item.key === key)) {
            errors.push(createError(relativeFile, `Duplicate value "${key}" in section @${activeTag}.`, "Remove the duplicate entry.", `@${activeTag}`, key));
            return;
        }
        if (["pgs-options", "pgs-data"].includes(activeTag) && /[\s[\]]/.test(key)) {
            errors.push(createError(relativeFile, `The @pgs-options entry "${key}" is not a valid key.`, "Document the key without its payload, for example position instead of position[top left].", "@pgs-options", key));
            return;
        }
        data[activeTag].push({ key, description });
    });

    const isHelper = toPosix(path.relative(REFERENCE_ROOT, file)).startsWith("helper/");
    // a part with no token of its own (the svg feature: turned on in mypgs.config.json, used through pgs.svg)
    // is documented by its API, like a helper
    const tokenless = !seenTags.has("pgs") && Array.isArray(data.api) && data.api.length > 0;
    const requiredTags = isHelper || tokenless ? HELPER_REQUIRED_TAGS : REQUIRED_TAGS;
    requiredTags.forEach(tag => {
        const value = data[tag];
        if (!seenTags.has(tag) || (Array.isArray(value) ? value.length === 0 : !value)) {
            errors.push(createError(relativeFile, `Required section @${tag} is missing or empty.`, `Add a valid @${tag} section.`, `@${tag}`));
        }
    });

    LIST_TAGS.forEach(tag => {
        if (seenTags.has(tag) && data[tag].length === 0) {
            errors.push(createError(relativeFile, `Section @${tag} is declared but empty.`, `Add at least one entry or remove the @${tag} section.`, `@${tag}`));
        }
    });

    const documentationContainer = hasValidHtmlWrapper ? initialHtmlComment[0] : first[0];
    const markupStart = hasValidHtmlWrapper ? documentationContainer.length : first.index + documentationContainer.length;
    const markup = normalizeEol(content.slice(markupStart)).trim();
    if (!markup) {
        errors.push(createError(relativeFile, "Missing HTML content below the comment.", "Keep the official HTML example after the documentation block."));
    }

    return { errors, data, markup, block: documentationContainer, hasBom };
}

// index of the "]" matching the "[" at openIndex, counting nested brackets and ignoring any "[" / "]" inside a JSON string (respects \" escapes)
function splitOption(value) {
    const openIndex = value.indexOf("[");
    if (openIndex === -1) return /^[^\s[\]]+$/.test(value) ? { key: value, payload: undefined } : { key: "", payload: undefined };

    const key = value.slice(0, openIndex);
    const closeIndex = findMatchingBracket(value, openIndex);
    if (!key || closeIndex !== value.length - 1) return { key: "", payload: undefined };

    return { key, payload: value.slice(openIndex + 1, closeIndex) };
}

// a demo="component" element is grouping-only (and never rendered in the docs Example section, see
// extractDemoItems) ONLY when it actually contains a nested demo="component" — in that case its
// own pgs/pgs-options/pgs-state attributes are incidental layout and shouldn't force a doc
// requirement. Without a nested component the element itself is the rendered example and its
// attributes are the real subject (see formAddon.html's outer <form demo="component"> against its
// inner, once-nested <section demo="component"> examples).
function stripComponentWrapperAttributes(markup) {
    const openTagPattern = /<([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*\bdemo\s*=\s*["'][^"']*\bcomponent\b[^"']*["'][^>]*>/g;
    let result = "";
    let lastIndex = 0;
    let match;

    while ((match = openTagPattern.exec(markup))) {
        const tagName = match[1];
        const openTag = match[0];
        const openTagEnd = match.index + openTag.length;
        const end = findMatchingCloseTag(markup, tagName, openTagEnd);
        const innerContent = end === -1 ? "" : markup.slice(openTagEnd, end);
        const hasNestedComponent = /\bdemo\s*=\s*["'][^"']*\bcomponent\b[^"']*["']/.test(innerContent);

        result += markup.slice(lastIndex, match.index);
        result += hasNestedComponent ? openTag.replace(/\s+pgs(?:-options|-data|-state)?\s*=\s*("[^"]*"|'[^']*')/g, "") : openTag;

        lastIndex = openTagEnd;
        openTagPattern.lastIndex = openTagEnd;
    }

    result += markup.slice(lastIndex);
    return result;
}

function stripSourceComments(value) {
    return value
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/(^|[^:])\/\/.*$/gm, "$1");
}

function normalizeName(value) {
    return value.replace(/^_/, "").replace(/[^a-z0-9]/gi, "").toLowerCase();
}

function singularName(value) {
    return value.endsWith("s") ? value.slice(0, -1) : value;
}

function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsExactToken(source, token) {
    const escaped = escapeRegExp(token);
    return new RegExp(`(^|[^A-Za-z0-9_-])${escaped}(?=$|[^A-Za-z0-9_-])`).test(source);
}

function containsPgsReference(source, token) {
    const escaped = escapeRegExp(token);
    const patterns = [
        new RegExp(`\\[pgs[^\\]]*(?:["']${escaped}["']|[~=]${escaped})(?=[\\]\\s])`),
        new RegExp(`\\.(?:querySelector|querySelectorAll|contains|add|remove|toggle)\\(\\s*["']${escaped}["']`),
        new RegExp(`pgs\\s*=\\s*["'][^"']*(?:^|\\s)${escaped}(?=\\s|["'])`),
    ];
    return patterns.some(pattern => pattern.test(source));
}

function loadSources() {
    return SOURCE_ROOTS.flatMap(root => walkFiles(root, file => /\.(?:js|scss)$/.test(file)))
        .map(file => ({
            file,
            relative: relativeToProject(file),
            name: normalizeName(path.basename(file, path.extname(file))),
            content: stripSourceComments(normalizeEol(fs.readFileSync(file, "utf8"))),
        }));
}

// every custom property a component exposes carries its own name as an exact, unhyphenated-free
// prefix (slides.html -> --slides-*, pageShell.html -> --pageShell-*, casing included) — unlike
// pgs-options matching this needs no fuzzy/singular fallback, the prefix alone is already specific
function extractCssVariables(template, allSourceContent) {
    const basename = path.basename(template, ".html");
    const pattern = new RegExp(`--${escapeRegExp(basename)}-[A-Za-z0-9-]+`, "g");
    // a name ending in "-" is the head of an interpolated one (--icon-glyph-#{$name}), not a
    // property anybody can write: the source text carries it, the documentation should not
    return [...new Set(allSourceContent.match(pattern) || [])]
        .filter(name => !name.endsWith("-"))
        .sort((a, b) => a.localeCompare(b, "en"));
}

function associateSources(template, documentation, sources) {
    const basename = normalizeName(path.basename(template, ".html"));
    const singularBasename = singularName(basename);
    const primaryTokens = documentation.pgs.map(item => item.key);

    // an exact (or singular) name match is the reference's own source, so prefix matches are
    // only a fallback: without this, form.scss counts as a source of formAddon.html merely
    // because "formaddon" starts with "form", and every option added to one is demanded of both
    const exactMatches = sources.filter(source =>
        source.name === basename || singularName(source.name) === singularBasename);

    // a page that documents several tokens (formAddon.html) also owns the JavaScript module named after
    // one of them (_selectBox.js for selectBox) when it documents what that module generates (_selectBox-*),
    // so the declaration is checked against the module on this page
    const generatedOwners = new Set(documentation["pgs-generated"]
        .map(item => normalizeName(item.key.replace(/^_/, "").split("-")[0])));
    const tokenModules = sources.filter(source =>
        source.file.endsWith(".js") && generatedOwners.has(source.name) && !exactMatches.includes(source));

    if (exactMatches.length > 0) return [...exactMatches, ...tokenModules];

    const nameMatches = sources.filter(source =>
        source.name.startsWith(basename) || basename.startsWith(source.name));

    if (nameMatches.length > 0) return nameMatches;
    return sources.filter(source => primaryTokens.some(token => containsPgsReference(source.content, token)));
}

// a token the JavaScript writes onto an element it builds: pgs().add() and option("component").add(),
// markup assembled as a string, or a direct setAttribute. Reading a token (querySelector) is deliberately not counted,
// because that is how the library finds markup the author wrote.
function extractEmittedPgs(source) {
    if (!source.file.endsWith(".js")) return [];

    const emitted = new Set();
    const patterns = [
        /pgs\([^)]*\)\s*\.\s*add\(([^)]*)\)/g,
        /\.option\(\s*["'][^"']+["']\s*\)\s*\.\s*add\(([^)]*)\)/g,
        /setAttribute\(\s*["']pgs["']\s*,\s*(["'][^"']+["'])/g,
    ];

    patterns.forEach(pattern => {
        for (const match of source.content.matchAll(pattern)) {
            for (const token of match[1].matchAll(/["']([A-Za-z_][\w-]*(?:\s+[A-Za-z_][\w-]*)*)["']/g)) {
                token[1].split(/\s+/).forEach(value => emitted.add(value));
            }
        }
    });

    const markup = source.content.replace(/\\"/g, '"');
    extractAttributes(markup).pgs.forEach(token => {
        if (/^[A-Za-z_][\w-]*$/.test(token)) emitted.add(token);
    });

    return [...emitted];
}

function extractSourceFacts(sources) {
    const facts = { options: new Set(), states: new Set(), emitted: new Set() };

    sources.forEach(source => {
        const content = source.content;
        const optionPatterns = [
            // what the module reads; an option it adds is markup it writes, counted by extractEmittedPgs
            /\.option\(\s*["'][^"']+["']\s*\)\s*\.\s*(?:contains|remove|toggle)\(\s*["']([^"']+)["']\s*(?=[,)])/g,
            /\.data\.(?:getValueBrackets|setValueBrackets)\(\s*["']([^"']+)["']\s*(?=[,)])/g,
            /pgs-data\s*[~*^$|]?=\s*["']([^"'\[\]\s]+)(?:\[[^\]]*\])?["']/g,
            /\[pgs\*="'([A-Za-z_][\w-]*)'"\]/g,
        ];
        const statePatterns = [
            /\.state\.(?:add|remove|toggle|contains)\(\s*["']([^"']+)["']\s*(?=[,)])/g,
            /pgs-state\s*[~*^$|]?=\s*["']([^"'\s]+)["']/g,
        ];

        optionPatterns.forEach(pattern => {
            for (const match of content.matchAll(pattern)) facts.options.add(splitOption(match[1]).key);
        });
        statePatterns.forEach(pattern => {
            for (const match of content.matchAll(pattern)) facts.states.add(match[1]);
        });
        extractEmittedPgs(source).forEach(token => facts.emitted.add(token));
    });

    facts.options.delete("");
    facts.states.delete("");
    return facts;
}

function validatePosition(file, option, errors) {
    if (option.payload === undefined) return;
    const parts = option.payload.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const side = parts[0];
    const align = parts[1];
    const allowed = {
        top: new Set(["left", "center", "right"]),
        bottom: new Set(["left", "center", "right"]),
        left: new Set(["top", "center", "bottom"]),
        right: new Set(["top", "center", "bottom"]),
    };

    if (parts.length !== 2 || !allowed[side]?.has(align)) {
        errors.push(createError(file, `Invalid payload for pgs-data dropdownPosition: "${option.payload}".`, "Use a compatible side/alignment pair, for example dropdownPosition[bottom center].", "@pgs-options", "dropdownPosition"));
    }
}

function validateTemplate(template, parsed, sources, allSourceContent) {
    const errors = [...parsed.errors];
    if (!parsed.data || !parsed.markup) return errors;

    const file = relativeToProject(template);
    const documentation = parsed.data;
    const attributes = extractAttributes(stripComponentWrapperAttributes(parsed.markup));
    // the wrapper's own pgs is stripped from the rendered example, but the author still wrote it,
    // so the "is this authored?" question has to be asked of the template as written
    const authoredPgs = new Set(extractAttributes(parsed.markup).pgs);
    const documentedPgs = new Set(documentation.pgs.map(item => item.key));
    const documentedGenerated = new Set(documentation["pgs-generated"].map(item => item.key));
    const documentedRelated = new Set(documentation.related.map(item => item.key));
    const documentedOptions = new Set([...documentation["pgs-options"], ...documentation["pgs-data"]].map(item => item.key));
    const documentedStates = new Set(documentation["pgs-state"].map(item => item.key));
    for (const [attribute, values, tag] of [["pgs", attributes.options, "pgs-options"], ["pgs-data", attributes.data, "pgs-data"]]) {
        const ownKeys = new Set(documentation[tag].map(item => item.key));
        for (const value of values) {
            const key = splitOption(value).key;
            if (!ownKeys.has(key) && !documentedRelated.has(key)) {
                errors.push(createError(file, `Option "${key}" is not documented for ${attribute}.`, `Document it in @${tag} or @related.`, tag, key));
            }
        }
    }
    const associatedSources = associateSources(template, documentation, sources);
    const associatedFacts = extractSourceFacts(associatedSources);

    attributes.pgs.forEach(token => {
        if (!documentedPgs.has(token) && !documentedGenerated.has(token) && !documentedRelated.has(token)) {
            errors.push(createError(file, `Undocumented pgs value: "${token}".`, "Add it to @pgs or to @related.", "@pgs", token));
        }
    });

    // the underscore is the visible half of the convention: it may only mark markup the library
    // builds, and it has to agree with the declaration
    [...documentedPgs, ...documentedRelated].forEach(token => {
        if (!token.startsWith("_")) return;

        errors.push(createError(file, `The value "${token}" starts with "_" but is not in @pgs-generated.`, "The underscore only marks markup the library builds: move it to @pgs-generated or drop the prefix.", documentedPgs.has(token) ? "@pgs" : "@related", token));
    });

    // the declaration has to keep matching the JavaScript, otherwise the tag rots into a comment
    documentedGenerated.forEach(token => {
        if (!associatedFacts.emitted.has(token)) {
            errors.push(createError(file, `The @pgs-generated value "${token}" is not generated by the JavaScript.`, "Move it to @pgs if it is now written by hand, or fix the name.", "@pgs-generated", token));
        }
    });

    // a token the JavaScript builds and no example writes by hand is not authorable markup:
    // either it belongs in @pgs-generated, or the example should show how to write it
    associatedFacts.emitted.forEach(token => {
        if (!documentedPgs.has(token) || authoredPgs.has(token)) return;

        errors.push(createError(file, `The @pgs value "${token}" is generated by the JavaScript and does not appear in the example.`, "Move it to @pgs-generated, or write it in the example if it can be composed by hand.", "@pgs", token));
    });

    documentedPgs.forEach(token => {
        if (documentedGenerated.has(token)) {
            errors.push(createError(file, `The value "${token}" appears in both @pgs and @pgs-generated.`, "Document it in one section only.", "@pgs", token));
        }

        if (documentedRelated.has(token)) {
            errors.push(createError(file, `The value "${token}" appears in both @pgs and @related.`, "Document it in one section only.", "@pgs", token));
        }
    });

    [...documentedPgs, ...documentedGenerated, ...documentedRelated].forEach(token => {
        const usedAsOption = [...attributes.options, ...attributes.data].some(value => splitOption(value).key === token);
        if (!attributes.pgs.includes(token) && !usedAsOption && !containsExactToken(allSourceContent, token)) {
            errors.push(createError(file, `Documented value not found in the template, JavaScript or SCSS: "${token}".`, "Fix the name or remove the entry that is not implemented.", documentedPgs.has(token) ? "@pgs" : "@related", token));
        }
    });

    [...attributes.options, ...attributes.data].forEach(rawOption => {
        const option = splitOption(rawOption);
        if (!option.key) {
            errors.push(createError(file, `Invalid pgs-options value: "${rawOption}".`, "Fix the syntax of the pgs-options attribute.", "@pgs-options", rawOption));
            return;
        }
        if (!documentedOptions.has(option.key) && !documentedRelated.has(option.key)) {
            errors.push(createError(file, `Undocumented pgs-options value: "${option.key}".`, "Add the key to the @pgs-options section or to @related.", "@pgs-options", option.key));
        }
        if (["modalContainerID", "modalContainerPGS", "stepTabsIcon"].includes(option.key) && (!option.payload || !option.payload.trim())) {
            errors.push(createError(file, `Missing payload for pgs-data "${option.key}".`, `Use ${option.key}[value] with a non-empty value.`, "@pgs-options", option.key));
        }
        // stepTabsIcon takes three shapes: full markup (opening with "<"), the name of an internal glyph, or a
        // list of classes. Only the second must stay a single word, because it is a key:
        // there can be several classes and the markup contains spaces by construction
        if (option.key === "stepTabsIcon") {
            const payload = (option.payload || "").trim();
            if (payload.startsWith("icon-") && /\s/.test(payload)) {
                errors.push(createError(file, `The name of a glyph in stepTabsIcon must be a single word: "${option.payload}".`, "Use the full markup, the name of a glyph, or a list of classes: stepTabsIcon[<span pgs='icon' class='material-symbols-outlined'>check</span>], stepTabsIcon[icon-check], stepTabsIcon[bi bi-star].", "@pgs-options", option.key));
            }
            if (payload.startsWith("<") && !/<[a-zA-Z][^>]*>/.test(payload)) {
                errors.push(createError(file, `The stepTabsIcon markup is not a valid tag: "${option.payload}".`, "Write a complete element, with its inner attributes in single quotes.", "@pgs-options", option.key));
            }
        }
        if (option.key === "dropdownPosition") validatePosition(file, option, errors);
    });

    [...documentation["pgs-options"], ...documentation["pgs-data"]].forEach(item => {
        const inTemplate = [...attributes.options, ...attributes.data].some(value => splitOption(value).key === item.key);
        if (!inTemplate && !associatedFacts.options.has(item.key) && !containsExactToken(allSourceContent, item.key)) {
            errors.push(createError(file, `The @pgs-options value "${item.key}" was not found in the linked sources.`, "Fix the name or remove the option that is not implemented.", "@pgs-options", item.key));
        }
    });

    // @related counts here as it does for the options written in the example: a component whose
    // markup carries an option owned by another component documents it as a reference, not as one
    // of its own. Demanding @pgs-options would put a foreign key in this component's table, which
    // reads as an offer to configure something this component does not own
    associatedFacts.options.forEach(option => {
        if (WITHHELD_OPTIONS.has(option)) return;
        if (!documentedOptions.has(option) && !documentedRelated.has(option)) {
            errors.push(createError(file, `Supported option that is not documented: "${option}".`, "Add it to the @pgs-options section, or to @related if it belongs to another component.", "@pgs-options", option));
        }
    });

    attributes.states.forEach(state => {
        if (!documentedStates.has(state)) {
            errors.push(createError(file, `Undocumented pgs-state value: "${state}".`, "Add it to the @pgs-state section.", "@pgs-state", state));
        }
    });

    documentation["pgs-state"].forEach(item => {
        if (!attributes.states.includes(item.key) && !associatedFacts.states.has(item.key) && !containsExactToken(allSourceContent, item.key)) {
            errors.push(createError(file, `The @pgs-state value "${item.key}" was not found in the linked template, JavaScript or SCSS.`, "Fix the name or remove the state that is not implemented.", "@pgs-state", item.key));
        }
    });

    associatedFacts.states.forEach(state => {
        if (!documentedStates.has(state)) {
            errors.push(createError(file, `Supported state that is not documented: "${state}".`, "Add it to the @pgs-state section.", "@pgs-state", state));
        }
    });

    documentation.api.forEach(item => {
        // a method with its arguments, or a property the instance or the module carries (instance.value);
        // a step of the chain may be a call too (instance.option(component).add(...flags))
        const signature = item.key.match(/^(?:new\s+)?((?:pgs|instance)(?:\.[A-Za-z_$][\w$]*(?:\([^)]*\))?)*?\.[A-Za-z_$][\w$]*)(?:\([^)]*\))?$/);
        if (!signature) {
            errors.push(createError(file, `Invalid API signature: "${item.key}".`, "Use a callable signature, for example pgs.modal.api(element) or instance.open(), or a property, for example instance.element.", "@api", item.key));
            return;
        }

        const identifiers = signature[1].replace(/\([^)]*\)/g, "").split(".");
        const implementationName = identifiers.at(-1);
        if (!containsExactToken(allSourceContent, implementationName)) {
            errors.push(createError(file, `Documented API not found in the sources: "${item.key}".`, "Fix the signature or remove the method that is not exposed.", "@api", item.key));
        }
    });

    return errors;
}

function renderList(items) {
    return items.map(item => `- \`${item.key}\`: ${item.description}`).join("\n");
}

// dedents a block by the smallest leading whitespace found among its non-empty lines
function dedent(text) {
    const lines = text.replace(/^\n/, "").replace(/\s+$/, "").split("\n");
    const indents = lines.filter(line => line.trim().length > 0).map(line => line.match(/^\s*/)[0].length);
    const minIndent = indents.length ? Math.min(...indents) : 0;
    return lines.map(line => line.slice(minIndent)).join("\n");
}

// pulls a <script type="..."> reference block out of the markup so it can render as its own titled section
function extractScriptBlock(markup, typeValue) {
    const safeType = escapeRegExp(typeValue);
    const pattern = new RegExp(`<script\\b[^>]*\\btype\\s*=\\s*["']${safeType}["'][^>]*>([\\s\\S]*?)<\\/script>`, "i");
    const match = markup.match(pattern);
    if (!match) return { content: null, markup };

    const cleanedMarkup = (markup.slice(0, match.index) + markup.slice(match.index + match[0].length))
        .replace(/\n{3,}/g, "\n\n")
        .trim();

    return { content: dedent(match[1]), markup: cleanedMarkup };
}

function stripDemoAttributesFromMarkup(html) {
    return html.replace(/\s+demo(?:-title|-description)?\s*=\s*("[^"]*"|'[^']*')/g, "");
}

// an element that only groups the example for the demo is not part of the example: demo="wrapper"
// keeps it in the live preview but prints what is inside it instead of itself. It can repeat at
// several levels side by side within one example (see Border's rows of spans), not just a single
// nested chain, so this scans the whole string for a match rather than assuming the next one is
// always at the very start.
function unwrapScaffold(markup) {
    let current = markup.trim();
    const openTagPattern = /<([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*>/g;

    while (true) {
        openTagPattern.lastIndex = 0;
        let match;
        let target = null;

        while ((match = openTagPattern.exec(current))) {
            if (/\bdemo\s*=\s*["'][^"']*\bwrapper\b[^"']*["']/.test(match[0])) {
                target = match;
                break;
            }
        }

        if (!target) return current;

        const openEnd = target.index + target[0].length;
        const end = findMatchingCloseTag(current, target[1], openEnd);
        if (end === -1) return current;

        const closing = current.lastIndexOf("<", end - 1);
        const inner = dedent(current.slice(openEnd, closing));

        current = current.slice(0, target.index) + inner + current.slice(end);
    }
}

// finds the index right after the closing tag matching an opening tag of tagName starting at fromIndex,
// counting nested occurrences of that same tag name (ignores every other tag, including void elements like <img>)
function findMatchingCloseTag(markup, tagName, fromIndex) {
    const tagPattern = new RegExp(`<(\\/?)${tagName}\\b[^>]*>`, "gi");
    tagPattern.lastIndex = fromIndex;
    let depth = 1;
    let match;

    while ((match = tagPattern.exec(markup))) {
        if (match[1]) {
            depth--;
            if (depth === 0) return match.index + match[0].length;
        } else if (!match[0].endsWith("/>")) {
            depth++;
        }
        tagPattern.lastIndex = match.index + match[0].length;
    }

    return -1;
}

// removes every demo="disabled" element (whole subtree) from the rendered "## Example" output — test-only
// markup that shouldn't appear in the generated docs, even though it stays in the file and still counts
// for @pgs/@pgs-options/@related validation (which runs on the untouched markup, not this output)
function stripDisabledElements(markup) {
    const openTagPattern = /<([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*\bdemo\s*=\s*["']disabled["'][^>]*>/g;
    let result = "";
    let lastIndex = 0;
    let match;

    while ((match = openTagPattern.exec(markup))) {
        const tagName = match[1];
        const openTagEnd = match.index + match[0].length;
        const end = findMatchingCloseTag(markup, tagName, openTagEnd);
        const removeEnd = end === -1 ? openTagEnd : end;

        result += markup.slice(lastIndex, match.index);
        lastIndex = removeEnd;
        openTagPattern.lastIndex = removeEnd;
    }

    result += markup.slice(lastIndex);
    return result.replace(/\n{3,}/g, "\n\n").trim();
}

// true when a demo="component" element actually has a nested demo="component" descendant, meaning
// it's transparent grouping markup rather than the rendered example itself (shared with
// stripComponentWrapperAttributes's own check, same rule). The boundary check (rather than an
// exact-value match) is what lets "component" combine with codeNone/previewNone in the same demo
// attribute, e.g. demo="component previewNone".
function hasNestedComponent(markup, start, end) {
    return /\bdemo\s*=\s*["'][^"']*\bcomponent\b[^"']*["']/.test(markup.slice(start, end));
}

// walks the example markup in document order, matching every <demo demo-h2=.../demo-h3=...> marker
// and every demo="component" element as it's encountered. A <demo demo-h2> marker becomes its own
// heading block immediately; a <demo demo-h3> marker is held as "pending" until the next titleable
// leaf consumes it. A demo="component" that contains a nested demo="component" is transparent — the
// walk doesn't stop at it, it just keeps scanning through its content for the nested demo-h3 +
// demo="component" pairs (see formAddon.html's outer <form demo="component"> around several inner
// ones), exactly the same way stripComponentWrapperAttributes decides whether the wrapper's own
// attributes are incidental. demo="wrapper" never appears in this top-level match at all — it's a
// purely nested instruction, unwrapped afterwards by unwrapScaffold, never its own block boundary.
// Matching "component" by boundary inside the quoted value (not requiring it to be the *whole*
// value) is what lets it combine with codeNone/previewNone, e.g. demo="component codeNone".
function extractDemoBlocks(markup) {
    const pattern = /<(demo)\b[^>]*>|<([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*\bdemo\s*=\s*["'][^"']*\bcomponent\b[^"']*["'][^>]*>/g;
    const blocks = [];
    let pendingH3 = null;
    let match;

    while ((match = pattern.exec(markup))) {
        if (match[1] === "demo") {
            const openTagEnd = match.index + match[0].length;
            const end = findMatchingCloseTag(markup, "demo", openTagEnd);
            const h2Match = match[0].match(/\bdemo-h2\s*=\s*(["'])((?:(?!\1).)*)\1/);
            const h3Match = match[0].match(/\bdemo-h3\s*=\s*(["'])((?:(?!\1).)*)\1/);
            const descriptionMatch = match[0].match(/\bdemo-description\s*=\s*(["'])((?:(?!\1).)*)\1/);
            const description = descriptionMatch ? descriptionMatch[2] : "";

            if (h2Match) blocks.push({ type: "heading", title: h2Match[2], description });
            else if (h3Match) pendingH3 = { title: h3Match[2], description };

            pattern.lastIndex = end === -1 ? openTagEnd : end;
            continue;
        }

        const tagName = match[2];
        const openTagEnd = match.index + match[0].length;
        const end = findMatchingCloseTag(markup, tagName, openTagEnd);
        if (end === -1) {
            pattern.lastIndex = openTagEnd;
            continue;
        }

        if (hasNestedComponent(markup, openTagEnd, end)) {
            // transparent wrapper: leave the pending marker alone and keep scanning its content
            pattern.lastIndex = openTagEnd;
            continue;
        }

        // a demo="component" only declares where one example starts: it is the grouping element,
        // never part of the example itself, so its own tag never reaches the copied code — exactly
        // like demo="wrapper". Only what sits inside it prints.
        const closing = markup.lastIndexOf("<", end - 1);
        const dedented = dedent(markup.slice(openTagEnd, closing));

        blocks.push({
            type: "item",
            title: pendingH3 ? pendingH3.title : "",
            description: pendingH3 ? pendingH3.description : "",
            // demo="codeNone" says there's nothing worth copying for this one (see demo.js): the
            // heading and description still print, only the fenced code is left out
            hideCode: /\bdemo\s*=\s*["'][^"']*\bcodeNone\b[^"']*["']/.test(match[0]),
            markup: stripDemoAttributesFromMarkup(unwrapScaffold(dedented)).trim(),
        });
        pendingH3 = null;

        pattern.lastIndex = end;
    }

    return blocks;
}

function fenceFor(text) {
    const runs = [...text.matchAll(/`+/g)].map(run => run[0].length);
    return "`".repeat(Math.max(3, (runs.length ? Math.max(...runs) : 0) + 1));
}

// related elements can be borrowed from any of the three attribute kinds (pgs/pgs-options/pgs-state);
// split them into labeled subgroups by how they're actually used in this template's markup, so a
// reader can tell which attribute to put each one in without re-checking the source
function renderRelatedSection(items, markup) {
    const attributes = extractAttributes(markup);
    const isOption = key => attributes.options.includes(key);
    const isData = key => attributes.data.some(value => splitOption(value).key === key);
    const isState = key => attributes.states.includes(key);
    const isPgs = key => attributes.pgs.includes(key);

    const groups = [
        ["PGS", items.filter(item => isPgs(item.key))],
        ["PGS Options (component brackets)", items.filter(item => !isPgs(item.key) && isOption(item.key))],
        ["PGS Data", items.filter(item => isData(item.key))],
        ["PGS States", items.filter(item => !isPgs(item.key) && !isOption(item.key) && isState(item.key))],
    ];
    const grouped = new Set(groups.flatMap(([, groupItems]) => groupItems));
    const ungrouped = items.filter(item => !grouped.has(item));

    const lines = ["", "## Related elements"];
    groups.forEach(([label, groupItems]) => {
        if (!groupItems.length) return;
        lines.push("", `### ${label}`, "", renderList(groupItems));
    });
    if (ungrouped.length) lines.push("", "### Other", "", renderList(ungrouped));
    return lines;
}

function renderMarkdown(template, documentation, markup, allSourceContent) {
    const relativeTemplate = relativeToProject(template);
    const marker = `<!-- Automatically generated from ${relativeTemplate}. Edit ${relativeTemplate} and run npm run docs:generate again. -->`;
    const sections = [marker, "", `# ${documentation.title}`, "", documentation.description];
    const sectionMap = [
        ["PGS", documentation.pgs],
        ["PGS generated by JavaScript", documentation["pgs-generated"]],
        ["PGS Options (component brackets)", documentation["pgs-options"]],
        ["PGS Data", documentation["pgs-data"]],
        ["PGS States", documentation["pgs-state"]],
        ["JavaScript API", documentation.api],
    ];

    sectionMap.forEach(([title, items]) => {
        if (items.length === 0) return;
        sections.push("", `## ${title}`, "", renderList(items));
    });

    if (documentation.related.length) sections.push(...renderRelatedSection(documentation.related, markup));

    const cssVariables = extractCssVariables(template, allSourceContent);
    if (cssVariables.length) sections.push("", "## CSS Variables", "", cssVariables.map(name => `- \`${name}\``).join("\n"));

    if (documentation.return) sections.push("", "## Output", "", documentation.return);

    const { content: jsonSchema, markup: markupAfterJson } = extractScriptBlock(markup, "application/json");
    const { content: jsUsage, markup: cleanedMarkup } = extractScriptBlock(markupAfterJson, "text/x-example-js");

    // the payload is the value of a pgs-data attribute, so print it as one
    if (jsonSchema) sections.push("", "## PGS Data fields", "", "```html", `pgs-data='${jsonSchema}'`, "```", "");
    if (jsUsage) sections.push("", "## JavaScript Usage", "", "```js", jsUsage, "```", "");

    const exampleMarkup = stripDisabledElements(cleanedMarkup);
    const demoBlocks = extractDemoBlocks(exampleMarkup);

    // a file whose examples open with <demo demo-h2="..."> already supplies its own top-level
    // heading, from the first block in the forEach below — pushing this one too duplicated it
    // (Example directly above Examples) on every file following that convention. A file with no
    // demo-h2 has nothing of its own, so it still gets this fallback, exactly as before
    const suppliesOwnHeading = demoBlocks.length > 0 && demoBlocks[0].type === "heading";
    if (!suppliesOwnHeading && (demoBlocks.length > 0 || exampleMarkup)) sections.push("", "## Example", "");

    if (demoBlocks.length > 0) {
        demoBlocks.forEach((block, index) => {
            if (index > 0) sections.push("");

            if (block.type === "heading") {
                sections.push(`## ${block.title}`);
                if (block.description) sections.push("", block.description);
                return;
            }

            if (block.title) sections.push(`### ${block.title}`);
            if (block.description) sections.push("", block.description);
            if (block.hideCode) return;
            sections.push("");
            const itemFence = fenceFor(block.markup);
            sections.push(`${itemFence}html`, block.markup, itemFence);
        });
        sections.push("");
    } else if (exampleMarkup) {
        const fence = fenceFor(exampleMarkup);
        sections.push(`${fence}html`, exampleMarkup, fence, "");
    }

    return sections.join("\n");
}

function printErrors(errors) {
    errors.forEach(error => {
        console.error(`[ERROR] ${error.file}`);
        console.error(error.message);
        if (error.section) console.error(`Section: ${error.section}`);
        if (error.value) console.error(`Value: ${error.value}`);
        console.error(`Hint: ${error.suggestion}`);
        console.error("");
    });
    console.error(`Generation aborted: ${errors.length} blocking errors.`);
}

function main() {
    // reference/html/guides/ is prose, handled entirely by the separate scripts/generate-guide-docs.js
    // (its own doc-comment rules, its own Markdown-prose rendering) — skipped here, not validated
    const references = walkFiles(REFERENCE_ROOT, file =>
        path.extname(file).toLowerCase() === ".html" && !toPosix(path.relative(REFERENCE_ROOT, file)).startsWith("guides/"));
    const errors = [];
    const outputPaths = new Map();

    references.forEach(template => {
        const output = toPosix(path.relative(DOCS_ROOT, getOutputPath(template))).toLowerCase();
        if (!outputPaths.has(output)) outputPaths.set(output, []);
        outputPaths.get(output).push(template);
    });
    outputPaths.forEach((files, output) => {
        if (files.length < 2) return;
        errors.push(createError(relativeToProject(files[0]), `Output path collision "docs/${output}" between: ${files.map(relativeToProject).join(", ")}.`, "Rename one of the templates to get distinct Markdown paths."));
    });

    const sources = loadSources();
    const allSourceContent = sources.map(source => source.content).join("\n");
    const parsedReferences = references.map(template => {
        const source = fs.readFileSync(template, "utf8");
        const parsed = parseDocumentationBlock(template, source);
        errors.push(...validateTemplate(template, parsed, sources, allSourceContent));
        return { template, parsed };
    });

    if (errors.length > 0) {
        printErrors(errors);
        process.exitCode = 1;
        return;
    }

    const expected = new Set();
    const counts = { created: 0, updated: 0, unchanged: 0, removed: 0 };

    parsedReferences.forEach(({ template, parsed }) => {
        const output = getOutputPath(template);
        const content = renderMarkdown(template, parsed.data, parsed.markup, allSourceContent);
        expected.add(path.resolve(output));
        fs.mkdirSync(path.dirname(output), { recursive: true });

        if (!fs.existsSync(output)) {
            fs.writeFileSync(output, content, "utf8");
            counts.created += 1;
            console.log(`[CREATED] ${relativeToProject(output)}`);
            return;
        }

        const existing = normalizeEol(fs.readFileSync(output, "utf8"));
        if (existing === content) {
            counts.unchanged += 1;
            console.log(`[UNCHANGED] ${relativeToProject(output)}`);
            return;
        }

        fs.writeFileSync(output, content, "utf8");
        counts.updated += 1;
        console.log(`[UPDATED] ${relativeToProject(output)}`);
    });

    MANAGED_DOC_DIRECTORIES
        .flatMap(directory => walkFiles(directory, file => path.extname(file).toLowerCase() === ".md"))
        .forEach(file => {
        if (expected.has(path.resolve(file))) return;
        const firstLine = normalizeEol(fs.readFileSync(file, "utf8")).split("\n", 1)[0];
        if (!GENERATED_MARKER.test(firstLine)) return;
        fs.unlinkSync(file);
        counts.removed += 1;
        console.log(`[REMOVED] ${relativeToProject(file)}`);
        });

    console.log("");
    console.log(`Summary: ${references.length} HTML references validated; ${counts.created} created; ${counts.updated} updated; ${counts.unchanged} unchanged; ${counts.removed} stale removed.`);
}

try {
    main();
} catch (error) {
    console.error(`[ERROR] ${error.message}`);
    process.exitCode = 1;
}
