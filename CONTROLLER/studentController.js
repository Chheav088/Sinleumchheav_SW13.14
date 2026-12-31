const listStudents = require('../MODEL/studentModel').listStudents;

//create a function to get all students
const getAllStudent = (req, res) => {
    return res.status(200).json({ status: 200, message: 'Students retrieved successfully', data: listStudents });
};
const createStudent = (req, res) => {
    const { student_name, age, gender, subject, payment } = req.body;
    const newStudent = { student_id: listStudents.length+1,
         student_name: student_name.trim(),
         gender: gender,
         age: age,
         subject: subject,
         payment: payment };
    listStudents.push(newStudent);
    return res.status(201).json({ status: 201, message: 'Student created successfully', data: newStudent });
}
module.exports = {
    getAllStudent,
    createStudent
};