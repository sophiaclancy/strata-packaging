# ProArt Strata

Packaging for the ASUS ProArt keyboard and mouse that lifts the product up to you, then gets reused as a gift box.

![Open keyboard box with the keyboard raised in mycelium](deck-photos/cover.jpg)

- [3D mockup](https://sophiaclancy.github.io/strata-packaging/) you can open, turn and peel
- [Deck](https://sophiaclancy.github.io/strata-packaging/deck.html), use the arrow keys

## How it works

Each product gets its own box. Opening the flaps pulls two paper strips tight, and that raises the tray 3.6 cm. The finger gaps are on the left and right, where your hands go.

The mycelium insert replaces foam. All the ASUS printing is on seaweed film that peels off, and QR codes replace the paper booklet. The to and from lines are already printed under the label.

This is a student concept for the ASUS packaging workshop at Berkeley. The sizes come from a 3D model. Nothing has been built, drop tested or peel tested yet.

## Make one

The cut plans are full size in 2 mm board. Red is cut and blue is fold.

- [Keyboard box](cut-plan-keyboard-box.svg)
- [Mouse box](cut-plan-mouse-box.svg)

Printable labels are the `label-*.png` files.

## Change it

All the sizes live in `src/plan.js`, and both the 3D model and the cut plans read from it.

```
npm install
npm run build
```
