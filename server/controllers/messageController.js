import coludinary from "../lib/cloudinary.js"
import Message from "../models/message.js"
import User from "../models/User.js"
import { io,userSocketMap } from "../server.js"


// Get all users except logged in users

export const getUserForSidebar = async (req, res) => {

    try {

        const userId = req.user._id
        const filteredUser = await User.find({ _id: { $ne: userId } }).select("-password")

        // Count number of messages not seen
        const unseenMessages = {}
        const promise = filteredUser.map(async (user) => {
            const messages = await Message.find({ senderId: user._id, receiverId: userId, seen: false })
            if (messages.length > 0) {
                unseenMessages[user._id] = messages.length
            }
        })

        await Promise.all(promise)
        res.json({ success: true, users: filteredUser, unseenMessages })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}

// Get all messages of selected user

export const getMessages = async (req, res) => {

    try {

        const { id: selectedUserId } = req.params
        const myId = req.user._id

        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: selectedUserId },
                { senderId: selectedUserId, receiverId: myId },
            ]
        })

        await Message.updateMany({ senderId: selectedUserId, receiverId: myId }, { seen: true })
        res.json({ success: true, messages })


    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}

// Api to mark message as seen using message id

export const markkMessageAsSeen = async (req, res) => {

    try {

        const { id } = req.params
        await Message.findByIdAndUpdate(id, { seen: true })
        res.json({ success: true })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}


// Send messages to slected user 

export const sendMessages = async (req, res) => {

    try {

        const { text, image } = req.body
        const receiverId = req.params.id
        const senderId = req.user._id

        let imgUrl;
        if (image) {
            const uploadResponse = await coludinary.uploader.upload(image)
            imgUrl = uploadResponse.secure_url
        }

        const newMessage = await Message.create({
            senderId,
            receiverId,
            text,
            image: imgUrl
        })

        // Emit the new message to the recivers socket
        const receiverSocketId = userSocketMap[receiverId]
        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage",newMessage)
        }
       
        res.json({ success: true, newMessage })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}