import express from "express"
const app = express()

app.use(express.json())

app.get("/api/user" , (req , res) => {
    res.status("User Route")
})

export default app