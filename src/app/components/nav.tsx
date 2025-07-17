import React from 'react'

type Props = {}

export default function Nav({}: Props) {
  return (

    <div className='flex justify-between items-center m-6 mb-7'>
        <img src="/logo.svg" alt="" className='w-32 h-5'></img>
        <button className='bg-[var(--Very-Pale-Blue)] text-[var(--Light-Pink)] outline-solid  w-28 h-7 rounded-4xl ease-linear
        hover:cursor-pointer hover:bg-[var(--Light-Pink)]  hover:text-[var(--Very-Pale-Blue)] hover:tran'> Try it free</button>


    </div>

  )
}