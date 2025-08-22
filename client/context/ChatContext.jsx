import { useContext, useEffect, useState } from "react";
import { createContext } from "react";
import { AuthContext } from "./AuthContext";
import toast from "react-hot-toast";

export const ChatContext = createContext()

export const ChatProvider = ({ children }) => {

    const [messages, setMessages] = useState([])
    const [users, setUsers] = useState([])
    const [selectedUser, setSelectedUser] = useState(null)
    const [unseenMessages, setUnseenMessage] = useState({})

    const { axios, socket } = useContext(AuthContext)

    // Fetch all users for sidebar
    const getUsers = async () => {
        try {
            const { data } = await axios.get('/api/messages/users')
            if (data.success) {
                setUsers(data.users)
                setUnseenMessage(data.unseenMessages)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    // Fetch messages for selected user
    const getMessages = async (userId) => {
        try {
            const { data } = await axios.get(`/api/messages/${userId}`)
            if (data.success) {
                setMessages(data.messages)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    // Send message
    const sendMessages = async (messageData) => {
        try {
            const { data } = await axios.post(
                `/api/messages/send/${selectedUser._id}`,
                messageData,
                { headers: { "Content-Type": "application/json" } }
            )
            if (data.success) {
                setMessages((prev) => [...prev, data.newMessage]) // ✅ append to state
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }

    // Subscribe to socket messages
    const subscribeToMessages = () => {
        if (!socket) return;

        // clear old listeners to prevent duplication
        socket.off("newMessage");

        socket.on("newMessage", (newMessage) => {
            if (selectedUser && newMessage.senderId === selectedUser._id) {
                newMessage.seen = true;
                setMessages((prev) => [...prev, newMessage]); // ✅ correct state update
                axios.put(`/api/messages/mark/${newMessage._id}`);
            } else {
                setUnseenMessage((prev) => ({
                    ...prev,
                    [newMessage.senderId]:
                        prev[newMessage.senderId] ? prev[newMessage.senderId] + 1 : 1,
                }));
            }
        });
    };

    useEffect(() => {
        subscribeToMessages();
    }, [socket, selectedUser]);

    const value = {
        users,
        selectedUser,
        messages,
        unseenMessages,
        getMessages,
        setUsers,
        getUsers,
        sendMessages,
        setSelectedUser,
        setUnseenMessage,
    };

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    )
}
