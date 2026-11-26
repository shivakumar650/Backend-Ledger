const express=require('express');
// const accountModel = require('../models/account.model');
const accountController=require('../controllers/account.controller')
const authMiddleware=require("../middleware/auth.middleware")
const router=express.Router();

//for create new account
router.post("/",authMiddleware.authMiddleware,accountController.createAccountController)
//get all accounts of the logged-in user
router.get('/',authMiddleware.authMiddleware,accountController.getUserAccountsController)
//get account balance
router.get('/balance/:accountId',authMiddleware.authMiddleware,accountController.getAccountBalanceController)
module.exports=router;