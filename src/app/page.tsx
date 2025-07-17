import Image from "next/image";
import Nav from "./components/nav";
import HeroSection from "./components/HeroSection";
import Stats from "./components/Stats";
import Img from "./components/img";
import H from "./components/H";
import P from "./components/p";
import Button from "./components/button";
import Footer from "./components/footer";

export default function Home() {
  return (
    <>
    <div>
      <Nav/>
    </div>
    <div>
      <HeroSection/>
    </div>
    <div>

    <Stats/>
    </div>
    <br />
    <div className="mb-10"></div>


      <div
     className="w-full h-28 bg-no-repeat bg-cover bg-[url(/bg-section-top-mobile-1.svg)]
        lg:bg-[url(/bg-section-top-desktop-1.svg)]  lg:h-40 
     "></div>
              <div className="flex flex-col gap-5 items-center justify-center bg-[var(--Soft-Blue)]
                              lg:flex-row-reverse lg:justify-around ">
                <Img src="illustration-grow-together.svg" alt=""
                 cn="max-w-[300px] items-center pb-[50px] mt-15 lg:max-w-[500px]" />


                <div className="flex  flex-col items-center text-center
                 lg:items-start lg:text-start lg:max-w-[500px]">
                  <H h3="Grow Together" cn="text-[30px] lg:ml-7"/>
                  <P txt=" Generate meaningful discussions with your audience and build a strong, loyal community. 
                  Think of the insightful conversations you miss out on with a feedback form."
                  cn="text-[15px] mb-15 m-7 "/>
                  
                </div>
              </div>

<div className="w-full h-14 bg-no-repeat bg-cover bg-[url(/bg-section-bottom-mobile-1.svg)]
        lg:bg-[url(/bg-section-bottom-desktop-1.svg)]  lg:h-40 "></div>
 
     

 
  

  <div className="flex  flex-col gap-5 items-center justify-around mt-20
                   lg:flex-row ">
                <Img src="illustration-flowing-conversation.svg" alt="" 
                cn="max-w-[300px] items-center pb-[50px] mt-15 lg:max-w-[500px]" />
                <div className="flex  flex-col items-center text-center
                                  lg:max-w-[530px]">
                  <H h3="Flowing Conversations" cn="text-[30px]"/>
                  <P txt="  You wouldn't paginate a conversation in real life, so why do it online? Our threads have 
                           just-in-time loading for a more natural flow."
                  cn="text-[15px] mb-22 m-6"   />
                </div>
              </div>





  <div className="w-full h-28  bg-no-repeat bg-cover bg-[url(/bg-section-top-mobile-2.svg)]
  lg:bg-[url(/bg-section-top-desktop-2.svg)]  lg:h-40 
  "></div>
    
    
    <div className="flex  flex-col gap-5 items-center justify-around bg-[var(--Soft-Blue)]
                    lg:flex-row-reverse  ">    
                <Img src="illustration-your-users.svg" alt=""
                 cn="max-w-[300px] items-center pb-[50px] mt-15 lg:max-w-[500px]" />
                <div className="flex  flex-col items-center text-center
                               lg:max-w-[530px]">
                  <H h3="Your Users" cn="text-[30px]"/>
                  <P txt=" It takes no time at all to integrate Huddle with your app's authentication solution. This means, 
                           once signed in to your app, your users can start chatting immediately."
                           cn="text-[15px] mb-15 m-7"   />
                </div>
              </div>

    
  <div className="w-full h-28  bg-no-repeat bg-cover bg-[url(/bg-section-bottom-mobile-2.svg)]
  lg:bg-[url(/bg-section-bottom-desktop-2.svg)]  lg:h-40 
  "></div>
    
   
    
    
    
    <div className="flex flex-col justify-center items-center text-center mt-[70px] mb-[200px]">
      <H h3="Ready To Build Your Community?" cn="text-[30px] font-bold"/>
      <Button/>
      
    </div>
    

    <div className="w-full h-12  bg-no-repeat bg-cover bg-[url(/bg-footer-top-mobile.svg)]
                   lg:bg-[url(/bg-footer-top-desktop.svg)]  lg:h-40 " > 
    </div>
    
    
    <Footer/>
     
     
    
    </>
  );
}
