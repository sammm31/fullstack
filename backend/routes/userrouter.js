const express = require("express");
const router = express.Router();
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const {getUsers, getUserbyId }=require("../controller/usercontroller")
router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)
router.get("/getUserbyId",
    authmiddleware,
    getUserbyId
)

module.exports = router;