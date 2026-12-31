import Deal from '@civ-clone/core-deal/Deal';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import RightOfPassageTerm from '../RightOfPassageTerm';
import Term from '@civ-clone/core-deal/Term';
import TermInRules from '@civ-clone/core-deal/Rules/TermInRules';
import Tile from '@civ-clone/core-world/Tile';
import TurnStart from '@civ-clone/core-player/Rules/TurnStart';
import Unit from '@civ-clone/core-unit/Unit';
import { agreements } from '@civ-clone/core-agreement/Agreement';
import { breakOff, DEFAULT_LENGTH } from '@civ-clone/core-agreement/agreeing';
import { carryOut } from '@civ-clone/core-deal/carryOut';
import { checkDeal } from '@civ-clone/core-deal/settle';
import { choicesOf } from '@civ-clone/core-deal/terms';
import { expect } from 'chai';
import { mayEnterLand } from '@civ-clone/base-diplomacy/lib/mayEnterLand';
import register from '../registerRules';
import { register as registerAgreements } from '@civ-clone/core-agreement/registerRules';

const setUp = () => {
  const game = new Game(),
    [host, guest] = [new Player(game.rules), new Player(game.rules)],
    deal = (): Deal =>
      new Deal(host, guest, new RightOfPassageTerm(host, guest));

  registerAgreements(game);
  register(game);
  game.rules.register(new TermInRules(new Effect((): boolean => true)));

  return {
    deal,
    game,
    guest,
    host,
    // Whether a unit of `player` may walk onto `other`'s land.
    may: (player: Player, other: Player): boolean =>
      mayEnterLand(
        { ruleRegistry: game.rules },
        { player: () => player } as Unit,
        {} as Tile,
        other
      ),
  };
};

describe('RightOfPassageTerm', (): void => {
  it('lets the other player’s units onto its giver’s land, one way', async (): Promise<void> => {
    const { deal, game, guest, host, may } = setUp();

    expect(may(guest, host)).equal(false);
    await carryOut(deal(), game.rules);

    expect(may(guest, host)).equal(true);
    expect(may(host, guest)).equal(false);
  });

  it('is given one each by two who let each other through', async (): Promise<void> => {
    const { game, guest, host, may } = setUp();

    await carryOut(
      new Deal(
        host,
        guest,
        new RightOfPassageTerm(host, guest),
        new RightOfPassageTerm(guest, host)
      ),
      game.rules
    );

    expect([may(guest, host), may(host, guest)]).eql([true, true]);
  });

  it('is not given by anything else that runs', async (): Promise<void> => {
    class LoanTerm extends Term {
      runs(): boolean {
        return true;
      }
    }

    const { game, guest, host, may } = setUp();

    await carryOut(
      new Deal(host, guest, new LoanTerm(host, guest)),
      game.rules
    );

    expect(game.extension(agreements).entries()).length(1);
    expect(may(guest, host)).equal(false);
  });

  it('runs out', async (): Promise<void> => {
    const { deal, game, guest, host, may } = setUp();

    await carryOut(deal(), game.rules);

    for (let i = 1; i < DEFAULT_LENGTH; i++) {
      game.rules.process(TurnStart, host);
      game.rules.process(TurnStart, guest);
    }

    expect(may(guest, host)).equal(true);
    game.rules.process(TurnStart, host);
    expect(may(guest, host)).equal(false);
  });

  it('ends as the agreement is broken off', async (): Promise<void> => {
    const { deal, game, guest, host, may } = setUp();

    await carryOut(deal(), game.rules);
    breakOff(game, game.extension(agreements).entries()[0], host);

    expect(may(guest, host)).equal(false);
  });

  it('can’t be given again while it runs', async (): Promise<void> => {
    const { deal, game, guest, host } = setUp(),
      choices = (from: Player, to: Player): number =>
        choicesOf(from, to, RightOfPassageTerm, game.rules).length;

    expect(choices(host, guest)).equal(1);
    await carryOut(deal(), game.rules);

    expect(choices(host, guest)).equal(0);
    expect(checkDeal(deal(), game.rules)!.reason).equal('invalid');
    expect(choices(guest, host)).equal(1);
  });

  it('is known to a saved game', (): void => {
    expect(setUp().game.classes.get('RightOfPassageTerm')).equal(
      RightOfPassageTerm
    );
  });
});
