import React from 'react'
import Button from './button'
import H from './H'
import P from './p'

type Props = {}

export default function HeroSection({}: Props) {
  return (
    <div className='flex flex-col  items-center gap-8 mt-20'>

            
              <H h1=' Build The Community Your Fans Will Love ' cn=''/>

           
               <P cn='text-[15px] pl-7 pr-7 text-[var(--Very-Dark-Cyan)] text-center'
                txt='Huddle re-imagines the way we build communities. You have a voice, but so does your audience. 
            Create connections with your users as you engage in genuine discussion.'/>


          <Button/>
          <img src="/screen-mockups.svg" alt="" className='w-[80%] m-5'></img>

    </div>
  )
}