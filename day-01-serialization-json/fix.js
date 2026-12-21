const { z } = require("zod");

const User = z.object({
  name: z.string(),
  joined: z.coerce.date(),
  sessionToken: z.string(),
});

const sent = { name: "Azuka", joined: new Date("2023-01-01") };
const received = JSON.parse(JSON.stringify(sent));

// Rule 1: turn the string back into a real Date
const joined = new Date(received.joined);
console.log(joined.getFullYear());

// Rule 2: check the shape with Zod
const check = User.safeParse(received);
console.log(check.success);
console.log(check.error.issues[0].path);
