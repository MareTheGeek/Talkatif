import jwt from 'jsonwebtoken'

export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET_KEY, {
    expiresIn: '7d',
  })
  res.cookie('jwt', token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, // milliseconds
    httpOnly: true, // prevents cross-site scripting attacks XSS
    sameSite: 'strict', // prevent cross-site req forgery attacks CSRF
    secure: process.env.NODE_ENV !== 'develpoment',
  })
  return token
}
