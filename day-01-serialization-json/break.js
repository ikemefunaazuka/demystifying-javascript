const user = {
  name: "Azuka",
  joined: new Date("2023-01-01"),
  sessionToken: undefined,
};

const json = JSON.stringify(user);
console.log(json);

const back = JSON.parse(json);
console.log(typeof back.joined);

back.joined.getFullYear(); // crash
