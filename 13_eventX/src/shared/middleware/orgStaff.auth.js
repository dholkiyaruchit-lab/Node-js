import staffModel from "../../features/org staff/orgStaff.model.js";
import httpError from "./HttpError.js";
import jwt from "jsonwebtoken"

const userAuth = async(req,res,next)=>{
    try {
        const authHeader = req.header("Authorization");

        if(!authHeader){
            next(new httpError("auth header is required",404));
        }

        const token = authHeader.replace("Bearer","");

        const decode = jwt.verify(token,process.env.JWT_SECRET);

        const user = await staffModel.findOne({
            _id:decode._id,
            "tokens.token":token,
        })
        if(!user){
            next(new httpError("unauthorized access",401));
        }
        req.user = user;
        req.token = token;
        next();
    } catch (error) {
        next(new httpError("authentication failed",500));
    }
}
export default userAuth;
