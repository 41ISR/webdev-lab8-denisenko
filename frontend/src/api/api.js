import axios from "axios"
import { useUserStore } from "../store/useUserStore"

const apiInstance = axios.create({
    // baseURL: "https://kitek.ktkv.dev/marketplace/",
    baseURL: "https://glowing-space-xylophone-4jw4v5xg69q4f7qvj-3001.app.github.dev/api/",
    headers: {
        "Content-Type": "application/json"
    }
})

apiInstance.interceptors.request.use((config) => {
    const { session } = useUserStore.getState()

    if (session?.token) {
        config.headers.Authorization = `Bearer ${session.token}`
    }
    
    return config
})


const registerUser = async (user) => {
    const res = await apiInstance.post("/auth/register", user)
    return res
}

const loginUser = async (user) => {
    const res = await apiInstance.post("/auth/login", user)
    return res
}

const sendItems = async (items) => {
    const res = await apiInstance.post("/items", items)
    return res
}

const getItems = async () => {
    const data = await apiInstance.get("/items")
    return data.data
}

const createBid = async (data) => {
    const {id, ...amount} = data
    const res = await apiInstance.post(`/items/${id}/bids`, amount)
    return res
}

const getStats = async () => {
    const data = await apiInstance.get("/stats")
    return data.data
}

const deleteItem = async (id) => {
    const data = await apiInstance.delete(`/items/${id}`)
    return data.data
}

export const api = {
    registerUser,
    loginUser,
    sendItems,
    getItems,
    createBid,
    getStats,
    deleteItem
}