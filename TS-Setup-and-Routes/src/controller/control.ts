import { type Request , type Response } from "express";

const getUser = (req : Request , res : Response) => {
    res.status(200).json({
        message : "User fetched successfully" ,
        status : true
    })
}

export { getUser}