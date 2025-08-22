import express from 'express'
import { getUserForSidebar,getMessages,markkMessageAsSeen, sendMessages } from '../controllers/messageController.js'
import {protectRoute} from '../middleware/auth.js'

const messageRouter = express.Router()

messageRouter.get('/users',protectRoute,getUserForSidebar)
messageRouter.get('/:id',protectRoute,getMessages)
messageRouter.put('/mark/:id',protectRoute,markkMessageAsSeen)
messageRouter.post('/send/:id',protectRoute,sendMessages)

export default messageRouter