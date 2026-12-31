import Term from '@civ-clone/core-deal/Term';

/**
 * A right of passage: for as long as it runs, the other player's units may cross its giver's land. Two who let each
 *  other through give one each.
 */
export class RightOfPassageTerm extends Term {
  runs(): boolean {
    return true;
  }
}

export default RightOfPassageTerm;
