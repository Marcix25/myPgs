// darkmode: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: the feature is neither imported nor started
import { pgs } from "../_pgs.js";
import { PGS_darkmode } from "../features/_darkmode.js";

pgs.registerModules({ darkmode: PGS_darkmode });
