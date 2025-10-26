import React from "react";
import Cards from "./Cards/Cards";
import arrow from '../assets/arrow.jpg'
import { LeftIndicator, RightIndicator } from '../Components/Right-Left-arrows/Indicators'

const steps = [
  {
    id: "Step 01",
    title: "Create Your Profile",
    desc: "Submit your details, skills, and caregiving experience.",
  },
  {
    id: "Step 02",
    title: "Start JLPT N5/N4 Training",
    desc: "Learn Japanese + caregiving culture through our A.C.E. method.",
  },
  {
    id: "Step 03",
    title: "Get Shortlisted & Interviewed",
    desc: "Connect with Japan’s top nursing homes and care facilities.",
  },
  {
    id: "Step 04",
    title: "Fly To Japan & Start Working",
    desc: "Receive your caregiver visa, relocate smoothly, and begin your new career.",
  },
];

export default function Example() {
  return (
    <div className="w-full min-h-screen bg-white py-10 px-8 text-black">

        <div className="lg:ml-6 mb-3 text-center sm:text-start ">

         <div className="flex justify-center sm:block">
    <div className="bg-teal-100 rounded-full mb-2 w-fit">
        <p className="text-teal-500 font-semibold text-sm py-2 px-6">
            ✦ &nbsp; H o w &nbsp; I t &nbsp; W o r k s
        </p>
    </div>
</div>

        
        
        <h2 className="text-3xl font-bold text-gray-800 mb-2">How It Works</h2>
        <p >4 Simple Steps to Your Job Abroad</p>
      </div> 
      
      
   <div className=" flex flex-col items-center">

     
      <div className="grid grid-cols-1 md:grid-cols-4 md:gap-6 w-full max-w-6xl relative">

        <img src={arrow} alt="" className="absolute top-0 right-2 -z-1 lg:z-1" />
        <img src={arrow} alt="" className="absolute  top-100 left-2 -z-1 lg:z-1 rotate-180" />
      

        {steps.map((step, index) => (
          <div
            key={step.id}
            className="transition-transform duration-500 md:transform-none"
            style={{
              transform: `translateY(${index * 140}px)`,
            }}
          >  
           {
            index==2?<LeftIndicator className="absolute -top-17 -left-8 w-20 h-20 -z-2 md:z-5" />:""
           } 
           {
            index==1 || index==3?<RightIndicator className="absolute -z-2 md:z-5 top-17 -left-20 w-20 h-20" />:""
           } 

            <Cards step={step} />
          </div>
        ))}
      </div>


      <div className=" mt-8 md:mt-115 w-full">
        <div className="bg-gradient-to-r from-green-50 to-cyan-50  text-center py-4 rounded-3xl">

             <button className="bg-gradient-to-r from-green-400 to-cyan-400 text-white font-semibold px-8 py-3 rounded-full hover:opacity-90 transition">
          Create My Profile →
        </button>

        </div>
       
      </div>

      <style jsx>{`
        @media (max-width: 767px) {
          .transition-transform {
            transform: none !important;
          }
        }
      `}</style>
    </div>

    </div>
  );
}
