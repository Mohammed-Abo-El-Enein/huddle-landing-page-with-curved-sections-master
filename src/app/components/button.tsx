import React from 'react'

type Props = {

}

export default function Button({ }: Props) {
  return (
    <div className="flex justify-center mt-5">

       <button className='bg-[var(--Pink)] text-[var(--Very-Pale-Blue)] w-52 h-10 rounded-4xl m-5 
         hover:bg-[var(--Very-Pale-Blue)] hover:text-[var(--Pink)] outline-solid  '
       
       >Get Started For Free</button>
     
    </div>
  )
}



export  function Btn({}: Props) {
  return (
    <div>
         
        <button className='bg-[var(--Pink)] text-[var(--Very-Pale-Blue)] w-30 h-10 rounded-[7px]  
                            hover:bg-[var(--Very-Pale-Blue)] hover:text-[var(--Pink)] hover:outline-solid'
              >Subscribe</button>
      </div>
  )
}
