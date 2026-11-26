const express=require('express');
const authController=require('../controllers/auth.controller')
const router=express.Router()
//post  /api/auth/register
router.post('/register',authController.UserRegister);

//post  /api/auth/login
router.post('/login',authController.UserLogin);
//post /api/auth/logout

router.post('/logout',authController.UserLogout)
module.exports=router;