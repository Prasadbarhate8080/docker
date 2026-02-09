import express from "express"
import { dbConnect } from "./db/dbConnect.js";
import { userModel } from "./models/userModel.js";
const app = express();
app.use(express.json())
app.use(express.urlencoded({extended:true}))

await dbConnect()

app.get("/", (req,res) => {
    res.send("app running")
})

app.get("/createUser",async(req,res) => {
    
    try {
        const user = await userModel.create({
            userName:"prasad",
            email:"pr@pr.com",
            password:"123456"
        })
        return res.send("user created")
    } catch (error) {
        console.log("error in creating user",error)
        return res.send("error in creating user")
    }
})
app.get("/getUser",async(req,res) => {
    try {
        const users = await userModel.find()
        return res.send(users)
    } catch (error) {
        
    }
})
app.listen(4000,() => {
    console.log("app is runnig on port:4000")
})