import express from "express";
import { connectToDb } from "./config/db.js";
import route from "./routes/fileUploadRoute.js";


const app = express();
const port =80;

connectToDb();
app.use(express.json());
app.use(express.static('static'));

app.use("/api",route);

app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);
});

