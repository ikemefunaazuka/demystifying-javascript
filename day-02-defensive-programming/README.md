# Crash Lab: break this page, then fix it

Companion code for **Demystifying JavaScript, Day 2: Defensive programming** by Precious Ikemefuna Azuka.

If you write JavaScript, you've met this one:

```text
TypeError: Cannot read properties of undefined (reading 'name')
```

You asked for something inside a box, and the box wasn't there. Crash Lab lets you do that on purpose. It shows the same
order on two cards. The careless card trusts the data. The careful card expects some of it to be missing. Press a button,
break the order, and watch which card is still standing.

## Try it

Download the folder and open `index.html`. There's nothing to install.

Prefer the terminal? You need Node.js 18 or newer:

```bash
git clone https://github.com/ikemefunaazuka/demystifying-javascript.git
cd demystifying-javascript/day-02-defensive-programming
npm run break   # every broken order, through both cards
npm test        # proves what each card does
```

## What each button shows you

| Button | Careless card | Careful card |
|---|---|---|
| No customer | crashes | says Guest |
| No address | crashes | says Not given |
| Free delivery | charges $5 | charges $0 |
| No items | crashes | shows 0 |
| No price | shows $NaN | stops: `Order 1042 has no price` |

## The three things to remember

**1. `?.` means "only keep going if something is there".** If it isn't, you get `undefined` back instead of a crash.

```js
const user = null;
console.log(user?.name ?? "guest"); // guest
```

**2. Use `??` for a backup, not `||`.** The `||` sign treats `0`, `""` and `false` as missing. That's how a free delivery
turns into a $5 charge.

```js
0 || 5; // 5, the zero is lost
0 ?? 5; // 0, the zero is kept
```

**3. Don't put `?.` everywhere.** A missing nickname is fine. A missing price is not, and hiding it only moves the problem
somewhere harder to find. Check what you can't live without once, where the data comes in, and stop with a clear message.
That's `check-order.js`.

## Where to look

- `careless.js` and `careful.js`: the same card written two ways. Read them side by side.
- `check-order.js`: the check that refuses an order with no price.
- `orders.js`: one good order and five broken ones. Add your own and a new button appears.
- `lab.js`: draws the page.

Found a way to crash the careful card? Tell me in the comments. I'd like to see it.
