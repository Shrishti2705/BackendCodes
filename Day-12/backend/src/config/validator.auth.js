import {body, validationResult} from 'express-validator'

export const validation=[
    body("email")
    .exists().withMessage("email is required")
    .isEmail().withMessage("invalid email address"),
    
    body("phone")
    .exists().withMessage("password is required")
    .isMobilePhone("en-IN").withMessage("enter valid phone number"),

    body("password")
    .exists().withMessage("password is required")
    .trim().isLength({min:8}).withMessage("enter password atleast 8 digits"),

    (req, res, next)=>{
        const errors=validationResult(req)
        if(!errors.isEmpty()){
            return res.status(400).json({message:"enter correct details", errors:errors.array()})
        }
        next()
    }
]

