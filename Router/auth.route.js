const Router = require('express').Router();
const AuthController = require('../Controller/auth.controller');
const {validateRegister,validateLogin} = require('../Validator/auth.Validator')



Router.post('/register',validateRegister, AuthController.registerStudent)

Router.post('/login', validateLogin, AuthController.loginStudent)

module.exports = Router;