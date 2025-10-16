import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className='bg-violet-600'>
        <div className=' flex justify-between mx-3 p-2'>
            <div className="logo">
                <h1 className='text-xl font-bold'>iTask</h1>
            </div>
        <ul className='flex gap-4 '>
            <li className='font-bold hover:bg-violet-800 cursor-pointer'>Home</li>
            <li className='font-bold hover:bg-violet-800 cursor-pointer'>About</li>
        </ul>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
