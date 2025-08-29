import React from 'react'
import { Link,useResolvedPath } from 'react-router'

const Header = () => {
  const {pathname}=useResolvedPath()
  return (
    <>
    <div className='w-full fixed p-2 shadow'>
        <div className='flex justify-center items-center gap-3'>
          <Link to={"/"} className='mr-auto'>   <img  src="https://cdn-icons-png.flaticon.com/512/2921/2921222.png" alt="todo logo" className="h-12 w-12 rounded-2xl ml-6" />  </Link>
      <Link to={"/add-to-do"}  className={pathname==="/add-to-do" ?"mr-4 p-3 bg-blue-500  rounded-2xl hover:bg-blue-950  text-amber-100 hover:border-8 pointer-events-none cursor-not-allowed" : "mr-4 p-3 bg-blue-500  rounded-2xl hover:bg-blue-950  text-amber-100 hover:border-8"}> Add todo
</Link>
<Link to={"/all-to-do"} className={ pathname==="/all-to-do"? "mr-24 p-3 bg-red-500  rounded-2xl hover:bg-red-950  text-amber-100  hover:border-8 pointer-events-none cursor-not-allowed": "mr-24 p-3 bg-red-500  rounded-2xl hover:bg-red-950  text-amber-100  hover:border-8 "} >All  todo
</Link>
            </div>
    </div>
    </>
  )
}

export default Header