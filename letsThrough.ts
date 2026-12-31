import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import RightOfPassageTerm from './RightOfPassageTerm';
import { agreements } from '@civ-clone/core-agreement/Agreement';

/** Whether `host` has agreed to let `guest`'s units cross its land, for now. */
export const letsThrough = (
  game: Pick<Game, 'extension'>,
  host: Player,
  guest: Player
): boolean =>
  game
    .extension(agreements)
    .getByPlayers(host, guest)
    .some((agreement) =>
      agreement.running(host).some((term) => term instanceof RightOfPassageTerm)
    );

export default letsThrough;
