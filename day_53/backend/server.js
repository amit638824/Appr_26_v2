import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";

const app = express();
const PORT = 7000;

app.use(cors());
app.use(express.json());

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    fathername: { type: String, required: true, trim: true },
    mothername: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    mobileNumber: { type: String, required: true },
    DOB: { type: String, required: true },
    gender: { type: String, required: true },
    Qualifications: { type: String, required: true },
    CourseName: { type: String, required: true },
    City: { type: String, required: true },
    State: { type: String, required: true },
    Address: { type: String, required: true },
    Password: { type: String, required: true }
  },
  { timestamps: true }
);

const User = mongoose.model("students", userSchema);

app.get("/", (req, res) => {
  res.send("Student Registration API is running");
});

// GET: fetch all students
app.get("/fetch", async (req, res) => {
  try {
    const students = await User.find().select("-Password").sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch students" });
  }
});

// POST: register a student
app.post("/register", async (req, res) => {
  try {
    const studentData = { ...req.body };

    if (!studentData.Password) {
      return res.status(400).json({ message: "Password is required" });
    }

    studentData.Password = await bcrypt.hash(studentData.Password, 10);
    const student = await User.create(studentData);
    const safeStudent = student.toObject();
    delete safeStudent.Password;

    res.status(201).json({ message: "Student registered successfully", student: safeStudent });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "This email is already registered" });
    }
    res.status(400).json({ message: error.message || "Registration failed" });
  }
});

// PUT: update student details
app.put("/update/:_id", async (req, res) => {
  try {
    const updates = { ...req.body };

    // If a new password is supplied, hash it before updating.
    if (updates.Password) {
      updates.Password = await bcrypt.hash(updates.Password, 10);
    } else {
      delete updates.Password;
    }

    const student = await User.findByIdAndUpdate(
      req.params._id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("-Password");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student updated successfully", student });
  } catch (error) {
    res.status(400).json({ message: error.message || "Update failed" });
  }
});

// DELETE: delete one student
app.delete("/dele/:_id", async (req, res) => {
  try {
    const result = await User.findByIdAndDelete(req.params._id);
    if (!result) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid student ID" });
  }
});

mongoose
  .connect("mongodb://127.0.0.1:27017/Form")
  .then(() => {
    console.log("DB Connected Successfully");
    app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
