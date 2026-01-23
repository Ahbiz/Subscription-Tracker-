import express from "express";
import { PORT } from "./config/env.js";
import userRouter from "./routes/user.routes.js";
import authRouter from "./routes/auth.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import connectToDatabase from "./config/database/mongodb.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import cookieParser from "cookie-parser";
import arcjetMiddleware from "./middlewares/arcjet.middleware.js";
import workflowRouter from "./routes/workflow.routes.js";
const app = express()

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser())
app.use(arcjetMiddleware)

// Database connection middleware for Serverless/Vercel
// This ensures that the database is connected before processing requests
app.use(async (req, res, next) => {
    if (process.env.NODE_ENV === 'production') {
        await connectToDatabase();
    }
    next();
});

app.use('/api/v1/auth', authRouter)
app.use('/api/v1/users', userRouter)
app.use('/api/v1/subscriptions', subscriptionRouter)
app.use('/api/v1/workflows', workflowRouter)

app.get('/', (req, res) => {
    res.send('Welcome to the subscription Tracker API! ')
})

app.use(errorMiddleware)

// Only start the server if we are running locally or in a traditional server environment
// Vercel exports the app as a module, so we don't want to call listen() there
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, async () => {
        console.log(`Subscription Tracker API is running on http://localhost:${PORT}`)
        await connectToDatabase()
    })
}
export default app