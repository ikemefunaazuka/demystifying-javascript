console.log(JSON.stringify({ a: NaN, b: Infinity, c: [undefined], d: () => 1 }));
try { JSON.stringify({ n: 10n }); } catch (e) { console.log(e.constructor.name + ": " + e.message); }
console.log(JSON.stringify(new Date("2023-01-01")));
