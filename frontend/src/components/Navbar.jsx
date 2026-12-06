import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import { LogOut, MessageSquare, Settings, User } from 'lucide-react'
import { useChatStore } from '../store/useChatStore'
import { useState } from 'react'

const Navbar = () => {
  const {  authUser } = useAuthStore()

  return (
    <header className='bg-base-100 border-b border-base-300 fixed w-full top-0 z-40 backdrop-blur-lg bg-base-100/80 font-rubik'>
      <div className='container mx-auto px-4 h-16'>
        <div className='flex items-center justify-between h-full'>
          <div className='flex items-center gap-8'>
            <Link
              to='/'
              className='flex items-center gap-2.5 hover:opacity-80 transition-all'
            >
              <div className='size-9 rounded-lg bg-primary/10 flex items-center justify-center'>
                <MessageSquare className='w-5 h-5 text-primary' />
              </div>
              <h1 className='text-lg font-medium'>talkatif.</h1>
            </Link>
          </div>

          <div className='flex items-center gap-2 '>
            <Link
              to={'/settings'}
              className={`btn btn-sm gap-2 transition-colors`}
            >
              <Settings className='size-4' />
              <span className='hidden sm:inline font-normal'>Settings</span>
            </Link>

            {authUser && (
              <>
                <div>
                  <h3 className='hidden sm:inline font-normal text-[14px]'>
                    {authUser.username}
                  </h3>
                </div>
                <Link
                  to={'/profile'}
                  className={`btn w-12 hover:bg-primary  rounded-full`}
                >
                  {/* <span className='hidden sm:inline font-normal'>Profile</span> */}
                  <div className='flex items-center gap-2'>
                    <div className='avatar'>
                      <div className='size-9 rounded-full relative'>
                        <img
                          src={authUser.profilePic || '/avatar.png'}
                          alt='Profile-Image'
                        />
                      </div>
                    </div>
                  </div>

                  {/* <User className='size-5' /> */}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
