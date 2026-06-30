import dotenv from "dotenv";
dotenv.config();
import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "../config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5001;


app.use(cors({
    origin: "http://localhost:5173",
})
); 
//middleware
app.use(express.json()); //to parse incoming JSON data in request bodies
app.use(rateLimiter)
  

//custom middleware to log request method and URL
//app.use ((req, res, next) => {
    //console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
   // next();
//});

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on PORT", PORT);
    });
});
