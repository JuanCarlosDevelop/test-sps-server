const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const { findByEmail } = require("./users");
const { SECRET } = require("./auth");

router.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = findByEmail(email);

  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Credenciales inválidas" });
  }

  const token = jwt.sign({ email: user.email, type: user.type }, SECRET, { expiresIn: '1h' });

  res.json({ token });
});
 
module.exports = router;
