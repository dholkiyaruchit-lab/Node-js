import registerSchema from "../../features/user/user.valid.js";
import httpError from "./HttpError.js";

const validate = (schema) => async function (email,password) {
    try {
        const {error} = schema.validate(req.body);

         if(error){
            return next(new httpError(error.details[0].message));
         }
     
    } catch (error) {
        throw new Error(error.message);
    }
}
export default validate;