const express = require('express');
const { SignUp, SignIn, makeAdmin, getAllUsers } = require('../controllers/user.controllers');
const isAuthentication = require('../utils/isAuthentication');
const router = express.Router();


router.post('/signup', SignUp);
router.post('/signin', SignIn);
router.patch("/newadmin/:userId", isAuthentication, makeAdmin);
router.get('/allusers', isAuthentication, getAllUsers);




module.exports = router;