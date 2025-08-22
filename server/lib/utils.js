 import jwt from 'jsonwebtoken'

//  Function to generate atokenn for user 

export const generateToken = (userId) => {
  const token = jwt.sign({userId},process.env.JWT_SECRETE)
  return token;
}