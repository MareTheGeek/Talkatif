import { X } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'
import { useChatStore } from '../store/useChatStore'

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore()
  const { onlineUsers } = useAuthStore()

  return (
    <div className='p-2.5 border-b border-base-300 font-rubik'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <div className='avatar'>
            <div className='size-12 rounded-full relative'>
              <img
                src={selectedUser.profilePic || '/avatar.png'}
                alt={selectedUser.username}
              />
            </div>
          </div>
          <div>
            <h3 className='font-medium text-lg/2 text- '>{selectedUser.username}</h3>
            <p className='text-sm/4 to-base-content/70 font-light italic'>
              {onlineUsers.includes(selectedUser._id) ? 'online' : 'offline'}
            </p>
          </div>
        </div>

        {/* close button */}
        <button
          onClick={() => setSelectedUser(null)}
          className='mr-2 rounded-full hover:bg-base-300 transition-colors p-2'
        >
          <X />
        </button>
      </div>
    </div>
  )
}

export default ChatHeader
