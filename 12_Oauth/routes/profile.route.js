
import express from "express"
import checkAuth from "../middleware/checkAuth.js";


const profileRouter = express.Router();


profileRouter.get("/", checkAuth, (req, res, next) => {

    res.render("profile", { user: req.user })

})

export default profileRouter;