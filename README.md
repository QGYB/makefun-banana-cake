# makefun-banana-cake
[![make.fun · u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/QGYB/makefun-banana-cake/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/QGYB/makefun-banana-cake/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

Final-round entry for the make.fun bounty "One Pound, One Perfect Banana Cake": a banana pound cake recipe, one pound each of flour, butter, sugar, eggs and banana, that tells the baker at every step whether it is going right.

## Why this line works

**Chinese, 996 characters.** The recipe is written in Chinese and comes to 996 characters, inside the 1000-character cap. `main.ts` refuses to write anything outside 1 to 1000.

**The mechanism: a right/wrong signal with a fix at every step.** Each step from creaming to unmoulding ends with 对 (what it looks like when it worked) and 错 (what it looks like when it did not, and what to do about it). Butter still yellow: beat 2 more minutes. Batter curdled: stir in a spoonful of the flour. Crack still wet and shiny: 5 more minutes. A first-time baker never has to guess whether to carry on; they check themselves against the signal and correct before the mistake is baked in.

**How it differs from the round-2 champion.** The champion it challenges gives a correct signal at each step: what the batter should look like when the step has worked. This line keeps that and adds the other half, a wrong signal with its fix at every step. A beginner who goes wrong then knows what to do next, instead of only knowing that something is off. The local tournament behind this line was calibrated first: the judge panel got the real round-1 versus round-2 anchor lines right 4/4 before any judging was counted.

**The judge brief's five criteria, in order.**

1. *Complete five-pound recipe.* Flour, butter, sugar, shelled eggs and peeled ripe banana at 1 pound (454 g) each, plus baking powder and salt, with tin size, oven temperature, rack position, batter weight per tin, bake time and cooling time all stated.
2. *Beginner clarity.* Seven numbered steps, each with a time or a count, a visible "right" signal, and a named "wrong" signal with its fix. Doneness is given four ways: colour of the crack, spring-back, skewer crumbs and a core temperature of 96°C.
3. *Delicious to imagine.* One paragraph follows a slice in the order you meet it: caramel and hot butter on the air, a thin crisp crust with a toffee edge, a fine golden crumb, honeyed banana with jammy pieces, a salt finish, and a softer, more banana-forward cake the next day.
4. *Two process-detailed variations.* Brown sugar, longan and walnut (toasting, soaking, the exact sugar split, when to fold in, extra bake time) and black sesame marble (how much batter to take out, what to add, how to layer, how many passes of the chopstick).
5. *Three fail-proof tips with mechanisms.* Moistness (carry-over heat, syrup soaking back in), even rise (curdling is fat and water separating, flour brings it back; the score line guides the crack), banana flavour (black-spotted fruit has turned its starch to sugar; freezing bursts the cells and releases juice).

**Local tournament evidence.** In order-swapped pairwise judging, this line beat the round-2 champion 20/24, and it beat all five of its round-2 neighbours 10/10.

## Run it

```
node main.ts
```

Needs Node 22+ (it runs the TypeScript file directly). It writes the recipe to `/output/entry.txt` and prints the character count.

## License

MIT — see [LICENSE](LICENSE).
