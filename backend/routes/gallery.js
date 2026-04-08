const express = require("express");

const router = express.Router();

const {
  createGallery,

  getGallerys,
  deleteGallerys,
  updateGallerys,
} = require("../controllers/gallery");
const authenticateJWT =require("../middleware/auth.middleware");

router.post("/", authenticateJWT, createGallery);
router.get("/", getGallerys);

router.delete("/:id", authenticateJWT, deleteGallerys);

router.put("/:id",authenticateJWT, updateGallerys);

module.exports = router;
