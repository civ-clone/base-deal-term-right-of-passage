"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RightOfPassageTerm = void 0;
const Term_1 = require("@civ-clone/core-deal/Term");
/**
 * A right of passage: for as long as it runs, the other player's units may cross its giver's land. Two who let each
 *  other through give one each.
 */
class RightOfPassageTerm extends Term_1.default {
    runs() {
        return true;
    }
}
exports.RightOfPassageTerm = RightOfPassageTerm;
exports.default = RightOfPassageTerm;
//# sourceMappingURL=RightOfPassageTerm.js.map