import { Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import { authorize } from "../middleware/authorize.js";
import { success } from "zod";

export const adminRouter = Router();

//Every routes in this file requires a logged-in ADMIN
adminRouter.use(authenticate, authorize("ADMIN"));

adminRouter.get("/ping", (_req,res) => {
    res.json({
        success:true,
        data:{message:"Welcome,admin"}
    })
})