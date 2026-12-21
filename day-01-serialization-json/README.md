# Why `JSON.stringify` deletes your data

Companion code for **Demystifying JavaScript, Day 1: Serialization and JSON** by Precious Ikemefuna Azuka.

JSON only understands plain data: strings, numbers, `true`/`false`, `null`, arrays and plain objects.
Anything else is changed or dropped **without an error**:

| You send | JSON gives you |
|---|---|
| `undefined` in an object | the key is **dropped** |
| a function | the key is **dropped** |
| `undefined` in an array | `null` |
| `NaN`, `Infinity` | `null` |
| a `Date` | a **string** (ISO 8601, via `Date.prototype.toJSON`) |
| a `BigInt` (`10n`) | **TypeError**: Do not know how to serialize a BigInt |

## Run it

Needs Node.js 18 or newer.

```bash
git clone https://github.com/ikemefunaazuka/demystifying-javascript.git
cd demystifying-javascript/day-01-serialization-json
npm install
npm run break   # the bug: the token disappears, the date comes back as a string, getFullYear() crashes
npm run fix     # the fix: rebuild the Date, validate the payload with Zod
npm run traps   # NaN, Infinity, undefined in arrays, functions, BigInt
```

(Or run the files directly: `node break.js`, `node fix.js`, `node traps.js`.)

## The files

- **`break.js`**: a `user` with a name, a join date and an `undefined` session token goes through `JSON.stringify` and
  `JSON.parse`. The token is gone, `typeof back.joined` is `"string"`, and `back.joined.getFullYear()` throws
  `TypeError: back.joined.getFullYear is not a function`.
- **`fix.js`**: the two rules from the video.
  1. Never trust a date that arrives as a string: turn it back with `new Date(received.joined)`.
  2. Check the shape of the payload with [Zod](https://zod.dev) at the edge, so a missing field fails loudly:
     `User.safeParse(received)` returns `success: false` with the path `['sessionToken']`.
- **`traps.js`**: the other values JSON quietly changes, and the one it refuses (`BigInt`).

## Expected output

```text
> node break.js
{"name":"Azuka","joined":"2023-01-01T00:00:00.000Z"}
string
TypeError: back.joined.getFullYear is not a function

> node fix.js
2023
false
[ 'sessionToken' ]

> node traps.js
{"a":null,"b":null,"c":[null]}
TypeError: Do not know how to serialize a BigInt
"2023-01-01T00:00:00.000Z"
```

## Takeaway

JSON is a messenger, not a mind reader. It carries what it understands and quietly drops the rest,
so rebuild your types after `JSON.parse` and validate every payload you did not create.

Follow the series for Day 2: the one check that stops your app from crashing.
