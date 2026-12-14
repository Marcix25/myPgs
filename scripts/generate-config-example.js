#!/usr/bin/env node
//= CONFIG EXAMPLE
// Writes mypgs.config.example.json at the root from assets/modules.json (exampleConfig() of mypgs/build):
// every part of page and components on, in the order they were added. Run by npm run precommit, so the
// file follows every part added to the library; the test checks that it is up to date.

"use strict";

const fs = require("fs");
const path = require("path");
const { exampleConfig } = require("../plugins/build.cjs");

const file = path.resolve(__dirname, "..", "mypgs.config.example.json");
fs.writeFileSync(file, exampleConfig());
console.log(`[mypgs] ${path.relative(process.cwd(), file)} written`);
