import React from 'react'
import P from './p'
import Img from './img'
import Phone from './phone'
import Email from './email'
import IconSocial from './iconSocial'
import H from './H'
import Button, { Btn } from './button'
import Input from './Input'


type Props = {}

export default function Footer({}: Props) {
  return (
    <div className='flex flex-col-reverse text-[var(--Very-Pale-Blue)] bg-[var(--Very-Dark-Cyan)] 
     lg:flex-row lg:w-full text-start lg:justify-around lg:gap-10  '>


<div className="flex flex-col gap-5 w-90 ">
    <Img src='/logo.svg' alt=''cn=' w-55 ml-5 mt-20' />
   
    <P txt='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris nulla quam, hendrerit lacinia 
      vestibulum a, ultrices quis sem.'
       cn='m-5  ' />
      
       <Phone/>
    
       <Email/>
       
       <IconSocial/>
</div>

<div className=' flex flex-col mt-15 gap-1 
                  lg:w-110 '>
   <H h3='Newsletter' cn='text-[25px] m-5 lg:ml-10   lg:mr-10'/>
   <P txt='To recieve tips on how to grow your community, sign up to our weekly newsletter. We’ll never 
        send you spam or pass on your email address'
         cn='m-5 lg:ml-10   lg:mr-12'    />
    <div  className='flex flex-col  gap-4  items-end mr-5
                      lg:flex-row  lg:ml-10 lg:mt-5'>
        <Input/>
        <Btn/>

     </div>


</div>




    </div>
  )
}