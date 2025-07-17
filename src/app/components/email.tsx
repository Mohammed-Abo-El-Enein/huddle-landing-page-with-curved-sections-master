import React from 'react'

type Props = {

}

export default function Email({}: Props) {
  return (
  
    <div className='flex flex-row items-center justify-items-start gap-5 ml-[30px]'>
        <img src="/icon-email.svg" alt='' className='w-[20px] h-[20px]' />
    <a href="mailto:example@fylo.com" className="text-white">
         example@fylo.com
    </a>
  </div>
  )
}