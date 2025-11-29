import express, { Request, Response } from 'express';
import { body, validationResult } from "express-validator";
import { RequestValidationError } from '../errors/request-validation-error';
import { DatabaseConnectionError } from '../errors/database-connection-error';
import { User } from '../models/user';
import { BadRequestError } from '../errors/bad-req-error';
import jwt from 'jsonwebtoken'
import { validateRequest } from '../middlewares/validate-request';
const router = express.Router();



router.post('/api/users/signup', [
    body('email').isEmail().withMessage('Email must be valid'),
    body('password')
        .trim()
        .isLength({ min: 4, max: 20 })
        .withMessage('Password must be between 4 and 20 characters')
],validateRequest,async (req: Request, res: Response) => {
    
    const { email, password } = req.body;
    //  check email in use
    const existingUser = await User.findOne({email});
    if(existingUser)
    {
        throw new BadRequestError('Email in use!!');
    }

    // hash password
    
    
    const user = User.build({email,password})
    await user.save()
    
    // generate jwt
    const userJwt = jwt.sign({
        id:user.id,
        email:user.email,
    }, process.env.JWT_KEY!);

    // store it on session obj
    req.session = {jwt:userJwt};
    
    res.status(201).send(user)
})

export { router as signupRouter };