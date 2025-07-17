import React from 'react'

type Props = {}

export default function Phone({}: Props) {
  return (
    <div className='flex flex-row items-center justify-items-start gap-5 ml-[30px]'>
    <img src="/icon-phone.svg" className='w-[20px] h-[20px]' />
<a
        href="tel:+1-543-123-4567"
        className="text-white">
       phone: +1-543-123-4567
      </a>

    </div>
  )
}