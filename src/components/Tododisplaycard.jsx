import React from 'react'

const Tododisplaycard = ({title,description,tag}) => {
  return (
    <>
<div className=' rounded-4xl border-2 p-4 text-white text-center relative'>
    <div>
<p className='font-extrabold text-4xl text-black'>

{title}
</p>
    </div>
    <div>
<p className='text-2xl text-black'>
{description}
</p>
    </div>
    <div className='absolute top-[-15px] left-[-10px] bg-green-300 rounded-full p-2'>

{tag}
    </div>
</div>
<div>
    {/* <button className="border-2 rounded-3xl p-2" onClick={onDelete}>delete</button> */}
</div>
    </>
  )
}

export default Tododisplaycard