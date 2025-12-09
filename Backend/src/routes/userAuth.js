const express = require('express');
const {register,adminRegister,logOut,login,getProfile,socialLoginCallback} = require('../controllers/userAuthent');
const userMiddleware = require('../middleware/userMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const passport = require('passport');

const authRouter = express.Router();

authRouter.post('/register',register);
authRouter.post('/login',login);

// === LOGIN INITIATION ROUTES ===
// Redirects the user to the provider's authentication page
authRouter.get('/google', passport.authenticate('google', { scope: ['profile', 'email'], session: false }));
authRouter.get('/github', passport.authenticate('github', { scope: ['user:email'], session: false }));

// === LOGIN CALLBACK ROUTES ===
// The provider redirects back to this URL after successful authentication
authRouter.get(
    '/google/callback',
    passport.authenticate('google', { failureRedirect: `${process.env.CLIENT_URL}/login`, session: false }),
    socialLoginCallback
);

authRouter.get(
    '/github/callback',
    passport.authenticate('github', { failureRedirect: `${process.env.CLIENT_URL}/login`, session: false }),
    socialLoginCallback
);


authRouter.post('/logOut',userMiddleware,logOut);
authRouter.post('/admin/register',adminMiddleware,adminRegister);
authRouter.get('/check', userMiddleware,(req,res)=>{

    const reply = {
        firstName: req.result.firstName,
        emailId: req.result.emailId,
        _id: req.result._id,
        role: req.result.role
    }

    res.status(200).json({
        user:reply,
        message:"Valid User"
    });
})

module.exports = authRouter;