const Joi = require('joi');
const CreateError = require('http-errors');

exports.validateStudentUpdate = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(30),
    email: Joi.string().email(),
  });

  const { error } = schema.validate(req.body);
  if (error) return next(CreateError(400, error.details[0].message));
  next();
};
