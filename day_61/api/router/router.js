import express from "express";
import { addStudent, deleteStudent, editStudent, getStudent, login, register } from "../controller/auth.controller.js";
import verifyToken from "../middleware/middleware.js";
const router = express.Router()

router.post("/register",register)
router.post("/login",login)
router.post("/add-student",verifyToken,addStudent)
router.get("/get-student",verifyToken,getStudent)
router.delete("/delete-student/:_id",verifyToken,deleteStudent)
router.put("/edit-student/:_id",verifyToken,editStudent)

export default router