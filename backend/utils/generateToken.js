import jwt from 'jsonwebtoken';

// This function takes a user ID and creates a signed JSON Web Token.
// It no longer interacts with the response object (res) directly.
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

export default generateToken;

