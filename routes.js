const express=require('express');
const router=express.Router();
const{getAllBook, AddBooksController, UpdateBookController}=require('./Controllers/bookController');
const { UserLoginController, getUserController, getUseremailController, UserLoginEmailController, UserRegisterController } = require('./Controllers/UserController');


// creating routes for all books

router.get('/all-book',getAllBook);


// creating routes to add book
router.post('/add-book',AddBooksController)

// creating path for update

router.post('/update-book/:id',UpdateBookController)


// =====================USER=================================

// add user
router.post('/add-user',UserRegisterController)

// get a user

router.get('/one-user/:id',getUserController)

// get by usermail

router.get('/user-mail',getUseremailController)

router.post('/user-login',UserLoginEmailController)



module.exports=router;
