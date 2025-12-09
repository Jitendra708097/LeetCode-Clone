const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt');
const User = require('../models/user');
const redisClient = require('./redis');

const jwtOptions = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.JWT_SECRET_KEY,
};

const jwtLogin = new JwtStrategy(jwtOptions, async (payload, done) => {
    try {
        // 1. Check if the token is blacklisted in Redis
        const isBlacklisted = await redisClient.get(`token:${payload.jti}`);
        if (isBlacklisted) {
            return done(null, false); // Token is invalid
        }

        // 2. If not blacklisted, find the user
        const user = await User.findById(payload.id);
        console.log("user: ",user);
        if (user) {
            return done(null, user);
        }
        return done(null, false);
    } catch (err) {
        return done(err, false);
    }
});

const googleLogin = new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET_ID,
    callbackURL: '/user/google/callback'
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const email = profile.emails[0].value;
        // Find a user by their googleId
        let user = await User.findOne({ googleId: profile.id });
        if (user) return done(null, user);

        // If no user, check if one exists with the same email
        user = await User.findOne({ emailId: email });
        if (user) {
            // If so, link the googleId to that account
            user.googleId = profile.id;
            user.photo = user.photo || profile.photos[0].value;
            await user.save();
            return done(null, user);
        }

        // If no user exists at all, create a new one
        const newUser = await User.create({
            googleId: profile.id,
            firstName: profile.displayName,
            emailId: email,
            photo: profile.photos[0].value,
        });
        return done(null, newUser);
    } catch (err) {
        return done(err, false);
    }
});

const githubLogin = new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET_ID,
    callbackURL: "/user/github/callback",
    scope: ['user:email']
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const email = profile.emails && profile.emails[0].value;
        let user = await User.findOne({ githubId: profile.id });
        if (user) return done(null, user);

        if (email) {
            user = await User.findOne({ emailId: email });
            if (user) {
                user.githubId = profile.id;
                user.photo = user.photo || profile.photos[0].value;
                await user.save();
                return done(null, user);
            }
        }
        
        const newUser = await User.create({
            githubId: profile.id,
            firstName: profile.displayName || profile.username,
            emailId: email,
            photo: profile.photos[0].value,
        });
        return done(null, newUser);
    } catch (err) {
        return done(err, false);
    }
});

module.exports = (passport) => {
    passport.use(jwtLogin);
    passport.use(googleLogin);
    passport.use(githubLogin);
};