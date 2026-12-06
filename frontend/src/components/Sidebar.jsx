import { useEffect, useState } from 'react'
import { useChatStore } from '../store/useChatStore'
import SidebarSkeleton from './skeletons/SidebarSkeleton'
import { Users } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } =
    useChatStore()
  const { onlineUsers } = useAuthStore()
  const [showOnlineOnly, setShowOnlineOnly] = useState(false)
  const filteredUsers = showOnlineOnly
    ? users.filter((user) => onlineUsers.includes(user._id))
    : users

  useEffect(() => {
    getUsers()
  }, [getUsers])

  if (isUsersLoading) return <SidebarSkeleton />

  return (
    <aside className='h-full w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200 font-rubik'>
      <div className='border-b border-base-300 w-full p-5'>
        <div className='flex items-center gap-2'>
          <Users className='size-6' />
          <span className='font-medium text-xl hidden lg:block'>Contacts</span>
        </div>
        {/* toggle online filter here */}
        <div className='mt-3 hidden lg:flex items-center gap-2'>
          <label className='cursor-pointer flex items-center gap-2'>
            <input
              type='checkbox'
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className='checkbox checkbox-sm'
            />
            <span className='text-sm'>Online</span>
          </label>
          <span className='text-xs text-zinc-500'>
            ({onlineUsers.length - 1} online)
          </span>
        </div>
      </div>

      <div className='overflow-y-auto w-full lg:p-3 lg:pt-1 no-scrollbar'>
        {filteredUsers.map((user) => (
          <button
            key={user._id}
            onClick={() => setSelectedUser(user)}
            className={`w-full p-3 my-2 flex items-center gap-2 hover:bg-primary hover:text-primary-content transition-colors rounded-lg ${
              selectedUser?._id === user._id
                ? 'bg-primary text-white ring-1 ring-base-300'
                : ''
            }`}
          >
            <div className='relative mx-auto lg:mx-0'>
              <div
                className={`p-1 rounded-full ${
                  onlineUsers.includes(user._id) ? 'ring-green-400 ring-2' : ''
                }`}
              >
                <img
                  src={user.profilePic || '/avatar.png'}
                  alt={user.username}
                  className='w-12 h-12 object-cover rounded-full'
                />
              </div>
            </div>

            <div className='hidden lg:block text-left min-w-0'>
              <div className='truncate'>{user.username}</div>
              <div className='text-sm/4 text-zinc-400 italic'>
                {onlineUsers.includes(user._id) ? 'online' : 'offline'}
              </div>
            </div>
          </button>
        ))}

        {filteredUsers.length === 0 && (
          <div className='text-center text-zinc-500 py-4'>No online users</div>
        )}
      </div>
    </aside>
  )
}

export default Sidebar
