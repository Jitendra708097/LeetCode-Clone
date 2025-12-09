const express = require('express');
const {problemCreate,problemUpdation,deleteProblemById,getAllProblem,getProblemById,solvedAllProblembyUser,submittedProblem} = require('../controllers/userProblem');
const adminMiddleware = require('../middleware/adminMiddleware');
const userMiddleware = require('../middleware/userMiddleware');
const problemRouter = express.Router();

//  create 
problemRouter.post('/create',adminMiddleware,problemCreate);
problemRouter.put('/update/:_id',adminMiddleware,problemUpdation);
problemRouter.get('/fetch/:_id',userMiddleware,getProblemById); // testing successfull.
problemRouter.get('/',userMiddleware,getAllProblem); // testing successfull.
problemRouter.delete('/delete/:_id',adminMiddleware,deleteProblemById);

problemRouter.get('/solvedProblemByUser',userMiddleware,solvedAllProblembyUser);
problemRouter.get('/submittedProblem',userMiddleware,submittedProblem);


module.exports = problemRouter;