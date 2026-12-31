const express = require('express');
const app = express();
const PORT = process.env.PORT || 4000;
app.use(express.json());

const liststudents =[
    {studentId: 1, name: 'Sin Leumchheav', age: 20, gender: 'Male', payment: 1200},
    {studentId: 2, name: 'Deoung Mengsreang', age: 22, gender: 'Female', payment: 1500},
    {studentId: 3, name: 'Rith Nampheng', age: 19, gender: 'Male', payment: 1000},
    {studentId: 4, name: 'Heng Menghour', age: 21, gender: 'Male', payment: 1300},
    {studentId: 5, name: 'Rotanak Vitou', age: 23, gender: 'Female', payment: 1600}
]
// 1.using status code 200 to get all students
app.get('/students', (req, res) => {
    res.status(200).json({ status:200, message: 'Students get successfully', data: liststudents });
});
// access root project directory    
app.get('/', (req, res) => {
    res.send('NodeJS server is running');
});
// Startup server nodeJS
app.listen(PORT, () => { 
    console.log(`Server is running with: http://localhost:${PORT}`);
});