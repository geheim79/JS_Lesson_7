const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Jane" },
  { id: 3, name: "Jim" },
];

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id); // /users/5
  if (isNaN(id)) {
    res.status(400).json({ message: "invalid id" });
    return;
  }
  const user = users.find((user) => user.id === id);
  if (!user) {
    res.status(404).json({ message: "not found" });
    return;
  }
  res.json(user);
});

app.get("/users", (req, res) => {
  const search = req.query.search; // /users?search=Jim&limit=1
  if (!search) {
    res.json(users);
    return;
  }
  const filteredUsers = users.filter((user) => user.name.includes(search));
  res.json(filteredUsers);
});

function generateId() {
  return (users?.[users.length - 1]?.id || 0) + 1;
}

app.post("/users", (req, res) => {
  const body = req.body;
  if (!body.name || typeof body.name !== "string") {
    return res
      .status(400)
      .json({ message: "name is required and name to be string" });
  }
  const user = { name: body.name, id: generateId() };
  users.push(user);
  return res.json(user)
});

app.delete("/users/:userId", (req, res) => {
    const id = Number(req.params.userId); // /users/5
  if (isNaN(id)) {
    res.status(400).json({ message: "invalid id" });
    return;
  }
  const foundIndex = users.findIndex((user) => user.id === id);
  if(foundIndex === -1){
    return res.status(404).json({message:"not found"})
  }
  const user = users[foundIndex];
  users.splice(foundIndex, 1);
  res.json(user);
})

app.get("/", (req, res) => {
  res.send("Hello World asdfasdf");
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
