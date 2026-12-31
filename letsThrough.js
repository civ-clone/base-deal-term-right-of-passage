"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.letsThrough = void 0;
const RightOfPassageTerm_1 = require("./RightOfPassageTerm");
const Agreement_1 = require("@civ-clone/core-agreement/Agreement");
/** Whether `host` has agreed to let `guest`'s units cross its land, for now. */
const letsThrough = (game, host, guest) => game
    .extension(Agreement_1.agreements)
    .getByPlayers(host, guest)
    .some((agreement) => agreement
    .running(host)
    .some((term) => term instanceof RightOfPassageTerm_1.default));
exports.letsThrough = letsThrough;
exports.default = exports.letsThrough;
//# sourceMappingURL=letsThrough.js.map