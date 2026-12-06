import User from '../models/user.model.js'
import Message from '../models/message.model.js'
import cloudinary from '../lib/cloudinary.js'
import { getReceiverSocketId, io } from '../lib/socket.js'

export const getUsers = async (req, res) => {
  try {
    const loggedInUserId = req.user._id
    const filteredUsers = await User.find({
      _id: { $ne: loggedInUserId },
    }).select('-password')

    const msgsToFromUser = await Message.find({
      $or: [{ senderId: loggedInUserId }, { receiverId: loggedInUserId }],
    })

    const convertDate = (date) => new Date(date).getTime()

    const sortedMessages = msgsToFromUser.sort(
      (latest, older) =>
        convertDate(older.createdAt) - convertDate(latest.createdAt),
    )

    const loggedInUserIdString = loggedInUserId.toString()
    const peopleTheUserTalkedTo = [
      ...new Set(
        sortedMessages.map((message) => {
          const senderId = message.senderId.toString()
          const receiverId = message.receiverId.toString()

          return senderId === loggedInUserIdString ? receiverId : senderId
        }),
      ),
    ]

    const findUser = await User.find({
      _id: { $in: peopleTheUserTalkedTo },
    }).select('-password')

    const usersById = new Map(
      findUser.map((user) => [user._id.toString(), user]),
    )

   const sortedUsers = peopleTheUserTalkedTo
     .map((id) => usersById.get(id))
     .filter(Boolean)

   const sortedUserIds = new Set(sortedUsers.map((user) => user._id.toString()))
   const remainingUsers = filteredUsers.filter(
     (user) => !sortedUserIds.has(user._id.toString()),
   )

   const usersForSidebar = [...sortedUsers, ...remainingUsers]

  //  console.log(usersForSidebar)
   res.status(200).json(usersForSidebar)
  } catch (error) {
    console.error('GetUsers Error: ', error.message)
    res.status(500).json({ error: 'Internal server error' })
  }
}

export const getMessages = async (req, res) => {
  try {
    const { id: yourId } = req.params
    const myId = req.user._id

    if (!myId) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: yourId },
        { senderId: yourId, receiverId: myId },
      ],
    })

    res.status(200).json(messages)
  } catch (error) {
    console.error('GetMessages Error:', error.message)
    res.status(500).json({ error: 'Internal Server Error' })
  }
}

export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body
    const { id: receiverId } = req.params
    const senderId = req.user._id
    // Image
    let imageUrl
    if (image) {
      // upload base64 image to cloudinary
      const uploadResponse = await cloudinary.uploader.upload(image)
      imageUrl = uploadResponse.secure_url
    }
    // Text
    const newMessage = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    })
    await newMessage.save()

    // socket.io functionality
    const receiverSocketId = getReceiverSocketId(receiverId)
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('newMessage', newMessage)
    }

    res.status(201).json(newMessage)
  } catch (error) {
    console.error('SendMessage Error: ', error.message)
    res.status(500).json({ error: 'Internal Server Error' })
  }
}
