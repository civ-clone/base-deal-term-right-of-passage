"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const criteria_1 = require("@civ-clone/core-deal/criteria");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const MayEnterLand_1 = require("@civ-clone/base-diplomacy/Rules/MayEnterLand");
const RightOfPassageTerm_1 = require("./RightOfPassageTerm");
const TermChoices_1 = require("@civ-clone/core-deal/Rules/TermChoices");
const TermValid_1 = require("@civ-clone/core-deal/Rules/TermValid");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
const letsThrough_1 = require("./letsThrough");
/** Rights of passage as a term in `game`: letting another player's units cross one's land without breaking a treaty. */
const register = (game) => {
    game.classes.register(RightOfPassageTerm_1.default);
    const canGive = (from, to) => from !== to && !(0, letsThrough_1.letsThrough)(game, from, to);
    game.rules.register(new TermChoices_1.default('base-deal-term-right-of-passage:choices', (0, criteria_1.choosing)(RightOfPassageTerm_1.default), new Effect_1.default((from, to) => canGive(from, to) ? [new RightOfPassageTerm_1.default(from, to)] : [])), new TermValid_1.default('base-deal-term-right-of-passage:valid', (0, criteria_1.termIs)(RightOfPassageTerm_1.default), new Effect_1.default((term) => canGive(term.from(), term.to()))), new MayEnterLand_1.default('base-deal-term-right-of-passage:unit/may-enter-land', new Effect_1.default((unit, tile, partner) => (0, letsThrough_1.letsThrough)(game, partner, unit.player()))));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map