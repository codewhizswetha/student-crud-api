const Student = require('../Model/student.model');
const jwt = require('jsonwebtoken');
const bcrypt = require("bcryptjs");

// Register student
exports.registerStudent = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const studentExists = await Student.findOne({ email });
    if (studentExists) {
      return res.status(400).json({ message: 'Student already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const student = await Student.create({ name, email, password: hashedPassword });
    res.status(201).json({
      msg: 'Student Register Successfully', student
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login student
exports.loginStudent = async (req, res) => {
  const { email, password } = req.body;
  try {
    const student = await Student.findOne({ email });
    if (!student) {
      console.log("Login failed: Student not found:", email);
      return res.status(400).json({ msg: "Invalid credentials" });
    }
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      console.log("Login failed: Wrong password for Student:", email);
      return res.status(400).json({ msg: "Invalid credentials" });
    }
    const token = jwt.sign(
      { id: student._id, email: student.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    console.log("Login success for Student:", email);
    res.json({
      token,
      student: { name: student.name, email: student.email },
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
