import { generateToken } from '../lib/utils.js'
import User from '../models/user.model.js'
import bcrypt from 'bcryptjs'
import cloudinary from '../lib/cloudinary.js'

export const signup = async (req, res) => {
  const { username, email, password } = req.body
  try {
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Fill out all fields' })
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: 'Password must be at leat 6 characters' })
    }
    const user = await User.findOne({ email })
    if (user) return res.status(400).json({ message: 'Email aready exists' })
    // hash password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    const newUser = new User({ username, email, password: hashedPassword })
    if (newUser) {
      // generate jwt token here
      generateToken(newUser._id, res)
      await newUser.save()
      res.status(201).json({
        _id: newUser._id,
        fullname: newUser.email,
        email: newUser.email,
        profilePic: newUser.profilePic,
      })
    } else {
      res.status(400).json({ message: 'Invalid user data' })
    }
  } catch (error) {
    console.log('Signup Error : ', error.message)
    res.status(500).json({ message: 'Internal Server Error' })
  }
}

export const login = async (req, res) => {
  const { email, password } = req.body
  try {
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }
    const isPassword = await bcrypt.compare(password, user.password)
    if (!isPassword) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }
    generateToken(user._id, res)
    res.status(200).json({
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      profilePic: user.profilePic,
    })
  } catch (error) {
    console.log('Login Error: ', error.message)
    res.status(500).json({ message: 'Internal Server Error' })
  }
}

export const logout = (req, res) => {
  try {
    res.cookie('jwt', '', { maxAge: 0 })
    res.status(200).json({ message: 'Logged out successfully' })
  } catch (error) {
    console.log('Logout Error: ', error.message)
    res.status(500).json({ message: 'Internal Server Error' })
  }
}

export const updateProfile = async (req, res) => {
  try {
    const { profilePic } = req.body
    const userId = req.user._id
    if (!profilePic) {
      return res.status(400).json({ message: 'Profile photo required' })
    }
    const uploadedResponse = await cloudinary.uploader.upload(profilePic)
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profilePic: uploadedResponse.secure_url },
      { new: true }
    )
    res.status(200).json(updatedUser)
  } catch (error) {
    console.log('Update profile Error: ', error.message)
    res.status(500).json({ message: 'Internal server error' })
  }
}

export const checkAuth = (req, res) => {
  try {
    res.status(200).json(req.user)
  } catch (error) {
    console.log('Authentication Error: ', error.message);
    res.status(500).json({message: 'Internal Server Error'})
  }
}
