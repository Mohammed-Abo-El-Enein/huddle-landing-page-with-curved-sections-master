import React from 'react'

type Props = {
  h1? :string
  h2?: string
  h3?: string
  h4?: string
  cn?: string
  span?:string
  hs?:string
}

export default function H({h1,h2, h3, h4, cn ,span,hs}: Props) {
  return (
    <div>
      <h1 className={ `text-3xl font-bold ml-8 mr-8 ${cn}`}>{h1} </h1>
  <h2 className= {`flex flex-col text-[50px] font-bold   ${cn}`  }     >{h2}   <span className='text-[var(--Soft-violet-accent)]'>{span}</span> {hs}</h2>
  <h3 className={`   ${cn}`}>{h3}</h3>

  </div>
  
)
}
//  return <></>