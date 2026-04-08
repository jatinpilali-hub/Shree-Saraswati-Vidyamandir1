const express = require("express");

const router = express.Router();

const {
  createTeacher,
  getTeachers,
  deleteTeachers,
  updateTeachers,
} = require("../controllers/teacher");
const authenticateJWT =require("../middleware/auth.middleware");

router.post("/", authenticateJWT, createTeacher);
router.get("/",  getTeachers);

router.delete("/:id",  authenticateJWT, deleteTeachers);

router.put("/:id", authenticateJWT, updateTeachers);
module.exports = router;
