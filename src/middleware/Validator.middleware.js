const {body,validationResult}=require("express-validator");

async function validateResult(req,res,next){

    const errors=validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({
            errors:errors.array()
        })
    }
    next()
}

function userValidationRules(){
     
    body("username")
    .isString()
    .withMessage("Username must be of a string type")
    .isLength({min:3 ,max:20})
    withMessage("Username must be min 3 length and max 20 length"),

    body("email")
    .isEmail()
    .withMessage("Please provide a valid email"),

    body("password")
    .isLength({min:6})
    .withMessage("password must be of minimum 6 character"),

    validateResult
}

module.exports={userValidationRules}