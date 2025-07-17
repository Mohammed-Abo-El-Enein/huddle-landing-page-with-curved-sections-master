import React from 'react'

type Props = {}

export default function Input({}: Props) {
  return (
    <div>
         <input type='text' placeholder='' className='w-80 h-10 rounded-[7px] pl-5 bg-[var(--Very-Pale-Blue)] text-[var(--Light-Pink)] '  ></input>
    </div>
  )
}