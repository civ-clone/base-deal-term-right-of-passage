# base-deal-term-right-of-passage

`RightOfPassageTerm`: while the agreement it's on runs, the other player's units may cross its giver's land without
breaking a treaty (`base-diplomacy`'s `MayEnterLand`). It's one way, so two who let each other through give one each.

- `letsThrough(game, host, guest)` says whether one is running.
- Units still there when it ends stay where they are. What a rule set makes of that is its own affair.
- Whether a game has the term is the rule set's (`TermInRules`), as are when (`TermAvailable`) and for how long
  (`AgreementLength`).
