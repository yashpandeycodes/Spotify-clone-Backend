const express=require("express");
const userController=require("../controllers/AuthController");
const validatorMiddleware=require("../middleware/Validator.middleware");

const router=express.Router();
router.post("/register",validatorMiddleware.userValidationRules,userController.registerUsers);

router.post("/login",userController.loginUser);

router.post("/logout",userController.logoutUser);

module.exports=router;

