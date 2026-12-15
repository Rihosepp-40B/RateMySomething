import "dotenv/config";
import express from "express";
import cors from "cors";
import { sync } from "./db.ts";
// approutes
import appRoutes from "./routes/appRoutes.ts";
import cookieParser from "cookie-parser"

const port = process.env.PORT || 8080;
const host = "localhost";

const app = express();
const frontendURL = process.env.FRONTEND_URL; //"localhost:8080"

app.use(cors({
    origin: frontendURL,
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())

//check jwt
//if (!process.env.JWT_SECRET || !frontendURL) {
//    throw new Error ("Codemonkey, yes, you, configure me, I am missing secre!! and frontend address!!")
//}

app.use((req, res, next) => {
    if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
        return next()
    }
    const origin = req.get("Origin")
    next();
})

appRoutes(app)

    app.listen(port, async() =>
{
    if (process.env.SYNC === "TRUE")
    {
        try {
        await sync()
    } catch (error) {
    let err = error as Error
    console.log(err.message)
}
    }
    console.log(`api jookseb aadressil http://${host}:${port}`)
})

