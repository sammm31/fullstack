const express = require("express")
const router = express.Router();

const {registerUser,loginuser,getUsers} = require("../controller/usercontroller")

router.post("/register",registerUser);
router.post ("/login",loginuser)
router.get ("/getUsers",getUsers);

module.exports = router;