import { choosing, termIs } from '@civ-clone/core-deal/criteria';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import MayEnterLand from '@civ-clone/base-diplomacy/Rules/MayEnterLand';
import Player from '@civ-clone/core-player/Player';
import RightOfPassageTerm from './RightOfPassageTerm';
import Term from '@civ-clone/core-deal/Term';
import TermChoices from '@civ-clone/core-deal/Rules/TermChoices';
import TermValid from '@civ-clone/core-deal/Rules/TermValid';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
import { defaultGame } from '@civ-clone/core-game/defaultGame';
import { letsThrough } from './letsThrough';

/** Rights of passage as a term in `game`: letting another player's units cross one's land without breaking a treaty. */
export const register = (game: Game): void => {
  game.classes.register(RightOfPassageTerm);

  const canGive = (from: Player, to: Player): boolean =>
    from !== to && !letsThrough(game, from, to);

  game.rules.register(
    new TermChoices(
      'base-deal-term-right-of-passage:choices',
      choosing(RightOfPassageTerm),
      new Effect((from: Player, to: Player): Term[] =>
        canGive(from, to) ? [new RightOfPassageTerm(from, to)] : []
      )
    ),
    new TermValid(
      'base-deal-term-right-of-passage:valid',
      termIs(RightOfPassageTerm),
      new Effect((term: Term): boolean => canGive(term.from(), term.to()))
    ),
    new MayEnterLand(
      'base-deal-term-right-of-passage:unit/may-enter-land',
      new Effect((unit: Unit, tile: Tile, partner: Player): boolean =>
        letsThrough(game, partner, unit.player())
      )
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;
