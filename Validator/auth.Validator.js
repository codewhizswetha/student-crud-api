
const Joi = require('joi');
const CreateError = require('http-errors');

// Registration validation
exports.validateRegister = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  });

  const { error } = schema.validate(req.body);
  if (error) return next(CreateError(400, error.details[0].message));
  next();
};

// Login validation
exports.validateLogin = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  });

  const { error } = schema.validate(req.body);
  if (error) return next(CreateError(400, error.details[0].message));
  next();
};
