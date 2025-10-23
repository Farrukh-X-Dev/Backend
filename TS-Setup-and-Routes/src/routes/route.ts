import  express  from "express"
import { getUser } from "../controller/control.ts"

const router = express.Router()

router.get('/api/user' , getUser )

export default router;