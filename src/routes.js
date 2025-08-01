const express = require("express");
const router = express.Router();
const { authenticateToken } = require("./auth");
const { users, add, remove, update, findByEmail } = require("./users");


router.use(authenticateToken);

router.get("/users", (req, res) => {
  res.json(users);
});
 
router.post("/users", (req, res) => {
  const { email, name, type, password } = req.body;
  if (findByEmail(email)) {
    return res.status(400).json({ message: "El correo ya está registrado" });
  }
  add({ email, name, type, password });
  res.status(201).json({ message: "Usuario creado" });
});

router.put("/users/:email", (req, res) => {
  const updated = update(req.params.email, req.body);
  if (!updated) {
    return res.status(404).json({ message: "Usuario no encontrado" });
  }
  res.json({ message: "Usuario actualizado" });
});

router.delete("/users/:email", (req, res) => {
  const deleted = remove(req.params.email);
  if (!deleted) {
    return res.status(404).json({ message: "Usuario no encontrado" });
  }
  res.json({ message: "Usuario eliminado" });
});

module.exports = router;
