import React from 'react'
import H from './H'
import P from './p'
import Img from './img'

type Props = {}

export default function Stats({}: Props) {
  return (
    <div className='flex  flex-col justify-center items-center gap-10  
                     lg:flex-row lg:justify-around  '>
         <div>
    <Img src='icon-communities.svg' alt='' cn=' w-6 h-6 '/>
      <H h2='1.4k+' cn=''/>
      <P txt='Communities Formed' cn=''/>
    </div>
    <div>
    <Img src='icon-messages.svg' alt='' cn=' w-6 h-6'/>
      <H h2=' 2.7m+' cn=''/>
      <div className='text-center'>
      <P txt='Messages' cn=''/>
      <P txt='Sent' cn=''/>
      </div>
    </div>


    </div>
  )
}