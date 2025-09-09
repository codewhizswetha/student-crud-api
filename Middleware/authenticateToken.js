const jwt = require('jsonwebtoken');
const CreateError = require('http-errors');
require('dotenv').config();

exports.IsUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader)
      return res.status(401).json({ message: "Authorization required." });


    const token = authHeader.split(" ")[1];

    if (!token)
      return res.status(401).json({ message: "Missing access token." });


    const decodedToken = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    console.log("Decoded token:", decodedToken);


    req.user = { id: decodedToken._id || decodedToken.id };

    next();
  } catch (error) {

    if (error.name === 'JsonWebTokenError')
      return next(CreateError.Unauthorized("Invalid access token."));
    else
      return next(CreateError.InternalServerError("Authentication error."));

  }
};
