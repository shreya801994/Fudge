import React, { useState } from 'react'
import { dummyConnectionsData } from '../assets/assets' 
import { Search } from 'lucide-react'
import UserCard from '../components/UserCard'
import Loading from '../components/Loading'


const Discover = () => {
  const [input , setInput] = useState('')
  const [users , setUsers] = useState(dummyConnectionsData)
  const [loading , setLoading] = useState(false)

  const handleSearch = async (e) => {
    if(e.key === 'Enter') {
      setUsers([])
      setLoading(true);
      setTimeout(()=>{
        setUsers(dummyConnectionsData)
        setLoading(false)
      },1000)
    }
  }
  return (
    <div className='min-h-screen bg-gradient-to-b from-slate-50 to-white'>
      <div className='max-w-6xl mx-auto p-6'>
        {/*Title*/}
        <div className='mb-8'>
          <h1 className='text-3xl font-bold text-slate-900 mb-2'>Discover People</h1>
          <p className='text-slate-600'>Connect with amazing people and keep yourself updated with what's cooking...</p>
        </div>
        {/*Search*/}
        <div className='mb-8 p-1.5 rounded-full border border-slate-200/60 bg-white/30 backdrop-blur-lg shadow-lg'>
          <div className='relative flex items-center bg-white rounded-full shadow-inner'>
            <Search className='absolute left-5 text-slate-400 w-5 h-5 pointer-events-none'/>
            <input 
              type="text" 
              placeholder='Who are you looking for?'
              className='w-full pl-14 pr-28 py-3 bg-transparent rounded-full focus:outline-none text-slate-700 placeholder:text-slate-400'
              onChange={(e)=>setInput(e.target.value)} 
              value={input} 
              onKeyUp={handleSearch}
            />
            <div className='absolute right-5 flex items-center space-x-2 cursor-pointer'>
              <kbd className='px-2 py-1 text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200/60 rounded-md'>⌘</kbd>
              <kbd className='px-2 py-1 text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200/60 rounded-md'>/</kbd>
            </div>
          </div>
        </div>
        <div className='flex flex-wrap gap-6'>
          {users.map((user)=>(
            <UserCard user={user} key={user._id}/>
          ))}
        </div>
        {
          loading && (<Loading height='60vh'/>)
        }
      </div>
      
    </div>
  )
}

export default Discover
