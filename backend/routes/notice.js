const express = require("express");

const router = express.Router();

const {
  createNotice,
  getNotices,
  deleteNotices,
  updateNotices,
} = require("../controllers/notice");
const authenticateJWT =require("../middleware/auth.middleware");

router.post("/", authenticateJWT, createNotice);
router.get("/", getNotices);

router.delete("/:id",authenticateJWT, deleteNotices);

router.put("/:id",  authenticateJWT, updateNotices);
module.exports = router;
