const Teacher = require("../models/Teacher.Model");

exports.createTeacher = async (req, res) => {
  try {
    const { name, subject, designation, bio, image } = req.body;

    if (!name || !subject || !designation || !bio || !image) {
      return res

        .status(400)

        .json({ status: "N", error: "All fields are required" });
    }

    const newTeacher = new Teacher({
      name,
      subject,
      designation,
      bio,
      image,
    });

    await newTeacher.save();

    return res

      .status(201)

      .json({ status: "Y", message: "add Teacher successfully" });
  } catch (error) {
    console.log(error);

    return res

      .status(500)

      .json({ status: "N", error: `Internal Server Error: ${error}` });
  }
};

exports.getTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find();
    if (!teachers || teachers.length === 0) {
      return res.status(400).json({ status: "Y", message: "No data found" });
    }

    return res
      .status(200)
      .json({ status: "Y", message: "Success", data: teachers });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ status: "N", error: `Internal Server Error: ${error}` });
  }
};

exports.deleteTeachers = async (req, res) => {
  let id = req.params.id;

  try {
    const teacher = await Teacher.findByIdAndDelete(id);
    if (!teacher) {
      return res.status.json({ status: "Y", message: "No Teacher found" });
    }

    return res
      .status(200)
      .json({ status: "Y", message: "Teacher Deleted Successfully" });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ status: "N", error: `Internal Server Error: ${error}` });
  }
};

exports.updateTeachers = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, subject, designation, bio, image } = req.body;

    // Optional validation (remove if partial update is allowed)
    if (!name || !subject || !designation || !bio || !image) {
      return res.status(400).json({
        status: "N",
        error: "All fields are required",
      });
    }
    const teacher = await Teacher.findById(id);
    if (!teacher) {
      return res.status(400).json({ status: "N", message: "No Teacher found" });
    }

    const updatedTeacher = await Teacher.findByIdAndUpdate(
      id,
      {
        name,
        subject,
        designation,
        bio,
        image,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedTeacher) {
      return res.status(404).json({
        status: "N",
        message: "No event found",
      });
    }

    return res.status(200).json({
      status: "Y",
      message: "Teacher Updated Successfully",
      data: updatedTeacher,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "N",
      error: "Internal Server Error",
    });
  }
};
