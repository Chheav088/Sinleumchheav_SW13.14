const exprees = require("express");
const router = exprees.Router();
const {getAllStudent, createStudent} = require('../CONTROLLER/studentController');

router.get('/', getAllStudent);
router.post('/', createStudent);

module.exports = router;