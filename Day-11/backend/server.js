
import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";


await connectDB()
app.listen(3000, ()=>{
    console.log("app is running")
})