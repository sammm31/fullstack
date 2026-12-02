const express = require("express")
const router = express.Router();

const {registerUser,loginuser,getUsers} = require("../controller/usercontroller")
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register",registerUser);
router.post ("/login",loginuser)
router.get ("/getUsers",getUsers);
router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)

module.exports = router;