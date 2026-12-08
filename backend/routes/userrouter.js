const express = require("express");
const router = express.Router();
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");
const {
    getUsers,
    getUserbyId,
    updateuserprofile,
    uploadProfilePhoto,getProfilePhoto
} = require("../controller/usercontroller");
router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)
router.get("/getUserbyId",
    authmiddleware,
    getUserbyId
)
router.patch("/updateuserprofile",
    authmiddleware,authorizedrole("admin"),
    updateuserprofile)
router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);

router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);



module.exports = router;