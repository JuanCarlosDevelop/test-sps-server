const express = require("express");
const cors = require("cors");
const routes = require("./routes");
const loginRoute = require("./login");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use("/auth", loginRoute);
app.use("/", routes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
