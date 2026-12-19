// position: left out by a project whose mypgs.config.json does not include it (see assets/modules.json),
// where the build resolves this file to an empty module: posStickyTwoWay then stays a posStickyHeader
import { pgs } from "../_pgs.js";
import { PGS_position } from "../components/_position.js";

pgs.registerModules({ position: PGS_position });
