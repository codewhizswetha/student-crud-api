const Router = require('express').Router();
const StudentController = require('../Controller/student.controller');
const {validateStudentUpdate} = require('../Validator/student.Validator')



Router.delete('/delstudent/:id', StudentController.deleteStudent)

Router.get('/:id', StudentController.getStudentById)

Router.get('/', StudentController.getStudents)

Router.put('/putstudents/:id', validateStudentUpdate,StudentController.updateStudent)

module.exports = Router;