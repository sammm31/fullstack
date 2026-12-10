
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createTask,
    getTasks,updateTask,
    deleteTask
} = require("../controller/taskcontroller");

router.post("/create", authmiddleware, createTask);
router.put("/update/:id", authmiddleware, updateTask);

router.get("/get", authmiddleware, getTasks);

router.delete("/delete/:id", authmiddleware, deleteTask);

module.exports = router;
