import jwt from 'jsonwebtoken';

/**
 * @desc    Generates a JWT token for the given user ID.
 * @param   id - The user's MongoDB ObjectId.
 * @returns A signed JWT string.
 */
const generateToken = (id) => {
  // Use 'jwt.sign' to create the token
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // The token will expire after 30 days
  });
};

export default generateToken;