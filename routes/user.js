const express = require("express");
const router = express.Router();
const User = require("../modules/user.js");
const wrapAsync = require("../modules/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/user.js");




// <====================================(signup)=================================================>
router.route("/signup")
.get(userController.signupLink)
.post(wrapAsync( userController.signup));

// <====================================(login)===========================================>
router.route("/login")
.get(userController.loginLink)
.post(saveRedirectUrl,
    passport.authenticate("local",{failureRedirect : "/login",failureFlash : true,}),
    userController.login);

// <=========================(logOut)===================================>
router.get("/logout",userController.logout);


module.exports = router;