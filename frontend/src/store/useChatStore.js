import { create } from 'zustand'
import toast from 'react-hot-toast'
import { axiosInstance } from '../lib/axios'
import { useAuthStore } from './useAuthStore'

export const useChatStore = create((set, get) => ({
  messages: [],
  users: [],
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,

  getUsers: async () => {
    set({ isUsersLoading: true })
    try {
      const res = await axiosInstance.get('/messages/users')
      set({ users: res.data })
    } catch (error) {
      console.error('Error fetching users: ', error)
      toast.error(error.response.data.message)
    } finally {
      set({ isUsersLoading: false })
    }
  },

  getMessages: async (userId) => {
    set({ isMessagesLoading: true })
    try {
      const res = await axiosInstance.get(`/messages/${userId}`)
      set({ messages: res.data })
    } catch (error) {
      toast.error(error.response.data.message)
      console.error('Error fetching messages: ', error)
    } finally {
      set({ isMessagesLoading: false })
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get()
    try {
      const res = await axiosInstance.post(
        `/messages/send/${selectedUser._id}`,
        messageData
      )
      set({ messages: [...messages, res.data] })
    } catch (error) {
      toast.error(error.response.data.message)
    }
  },

  subscribeToMessages: () => {
    const { selectedUser } = get()
    if (!selectedUser) return
    const socket = useAuthStore.getState().socket

    socket.on('newMessage', (newMessage) => {
      const isMessageSentFromSelectedUser =
        newMessage.senderId === selectedUser._id
      if (!isMessageSentFromSelectedUser) return
      set({
        messages: [...get().messages, newMessage],
      })
    })
  },

  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket
    socket.off('newMessage')
  },

  setSelectedUser: (selectedUser) => set({ selectedUser }),
}))


// {
//   id: "0e52e14d-008e-4bc6-a782-596e80e2161e",
//   name: "Shoulders",
//   subMuscles: [
//     {
//       exercises: [],
//       id: "7feb6c1e-d947-4e67-9936-c7857ca24fe7",
//       name: "Front Delts"
//     },
//     {
//       exercises: [],
//       id: "338deaaa-303a-4ab4-9c02-9b0795bff751",
//       name: "Side Delts"
//     },
//     {
//       exercises: [],
//       id: "69aa9046-83f6-4e5d-8864-5052e610054b",
//       name: "Rear Delts"
//     }
//   ]
// }

// {
//   selectedExerciseIds: [
//     "aec03624-939d-4501-aea1-7acaab1707e8", "6378a2ae-3639-472a-96c0-04d01378a0fb"
//   ],
//   selectedMainMuscleId: "0e52e14d-008e-4bc6-a782-596e80e2161e",
//   selectedSubMuscleId: "7feb6c1e-d947-4e67-9936-c7857ca24fe7"
// }

// {
//   session_exercise_id: "",
//   exercise_id: "20c6ee0d-d571-4136-b9ca-990a12682a3e",
//   exercise_name: "Upright Row",
//   sets: [],
//   sub_muscle_id: "338deaaa-303a-4ab4-9c02-9b0795bff751",
//   sub_muscle_name: "Side Delts"
// }

// {
//   session_id: "",
//   status: "Not Started",
//   time_ended: null,
//   time_started: ""
//   exercise_list: [
//   {
//       exercises: [Array],
//       main_muscle_group: "Shoulders",
//       main_muscle_id: "0e52e14d-008e-4bc6-a782-596e80e2161e"
//   }
// ]
// }

// [
//   {
//     main_muscle_id: "0e52e14d-008e-4bc6-a782-596e80e2161e",
//     main_muscle_group: "Shoulders",
//     exercises: [[Object], [Object]],
//   },
//   {
//     main_muscle_id: "430f748d-304b-475c-9ae0-1763b9b522bc",
//     main_muscle_group: "Chest",
//     exercises: [[Object], [Object]],
//   }]
