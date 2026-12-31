import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
/** Whether `host` has agreed to let `guest`'s units cross its land, for now. */
export declare const letsThrough: (
  game: Pick<Game, 'extension'>,
  host: Player,
  guest: Player
) => boolean;
export default letsThrough;
