import express from 'express'
import { singUp,login,updateProfile, checkAuth, } from '../controllers/userController.js'
import { protectRoute } from '../middleware/auth.js'

const userRouter = express.Router()

userRouter.post('/signup',singUp)
userRouter.post('/login',login)
userRouter.put('/update-profile',protectRoute, updateProfile)
userRouter.get('/check',protectRoute, checkAuth)

export default userRouter;