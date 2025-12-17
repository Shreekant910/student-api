// let students = require('../data/students');
let Student = require("../models/student");
let Products = require("../models/products");

//  get all students

exports.getstudents = async (req, res) => {
  const student = await Student.find();
  res.json(student);
};
// get student by id
exports.getstudentbyid = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      return res.json(student);
    }

    return res.status(404).json({ message: "Student not found" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
exports.adddstudent = async (req, res) => {
  let newstudent = {
    name: req.body.name,
    course: req.body.course,
  };
  const student = new Student(newstudent);
  await student.save();
  res.json(Student);
};
exports.updatestudent = async (req, res) => {
  try {
   

    const updates = {};
    if (req.body.name) updates.name = req.body.name;
    if (req.body.course) updates.course = req.body.course;

    const student = await Student.findOneAndUpdate(
    {_id: req.params.id},
      { $set: updates },
      { new: true }
    );

    if (student) return res.json(student);

    return res.status(404).json({ message: "Student not found" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
exports.deletestudent = (req, res) => {
  const id = parseInt(req.params.id);
  const index = Student.findIndex((stu) => stu.id === id);
  if (index !== -1) {
    Student.splice(index, 1);
    res.json(Student, { message: "Student deleted successfully" });
  } else {
    res.status(404).json({ message: "Student not found" });
  }
};

exports.getProducts =async(req,res)=>{
const page = parseInt(req.query.page)||1;
const limit = parseInt(req.query.limit)||10;

const skip =(page-1)*limit;
const products = await Products.find({},{_id:0}).skip(skip).limit(limit);

const total = await Products.countDocuments();

res.json({
  page,
  limit,
  totalPages: Math.ceil(total/limit),
  totalProducts: total,
  products
})



}