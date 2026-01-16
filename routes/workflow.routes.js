import router from "express";
import { sendReminders } from "../controllers/workflow.controller.js";
const workflowRouter = router()

workflowRouter.post('/subscription/reminder', sendReminders)

export default workflowRouter; 
