const express = require('express');
const router = express.Router();
const controller = require('../controllers/studentController');
const auth = require("../middleware/auth");

// Route to get all students
router.get('/students',auth,controller.getstudents);

router.get('/students/:id',auth, controller.getstudentbyid);

router.post('/', controller.adddstudent);

router.put('/:id', controller.updatestudent);

router.delete('/:id', controller.deletestudent);

router.get('/products',controller.getProducts);
//products?page=3&limit=10


module.exports = router;