const express = require("express");
const dotenv =require("dotenv");
dotenv.config({path:"./config/.env"});
const app =express();
const connectDB = require("./config/db");
connectDB();
const morgan = require("morgan");
const cors = require("cors");


const PORT = process.env.PORT;


//middleware
app.use(morgan("dev"));
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));


// importing routers

const contactRoutes = require("./routes/contact");

const eventRoutes = require("./routes/event");
const galleryRoutes = require("./routes/gallery");
const noticeRoutes = require("./routes/notice");
const teacherRoutes = require("./routes/teacher");
const authRoutes = require("./routes/auth");



//using routers
app.use("/api/contact", contactRoutes);
app.use("/api/event", eventRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/notice", noticeRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, (req, res) => {
    console.log(`Server is running on PORT ${PORT}`);
});