import React from 'react'

type Props = {}

export default function IconSocial({}: Props) {
  return (
    <div className="flex gap-6 md:ml-[50px] mb-[50px]  ml-7 ">
    <a href="https://facebook.com"><img  src="icon-facebook.svg" alt="Facebook" className=""/> </a>
    <a href="https://x.com"   ><img   src="/icon-twitter.svg" alt="Twitter" className=" "/></a>
    <a href="https://instagram.com" ><img  src="/icon-instagram.svg" alt="Instagram" className="" /></a>
  </div>
  )
}