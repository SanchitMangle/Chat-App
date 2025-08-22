import {v2 as coludinary} from 'cloudinary'

coludinary.config({
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRETE,
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
})

export default coludinary