const { IsUser } = require("../Middleware/authenticateToken");

const Router = require("express").Router();

Router.get("/", (_, res) => {
  res.json({ message: "Server works ..." });
});

Router.use("/students", IsUser, require("./student.route"));

Router.use('/', require("./auth.route"));

module.exports = Router;
