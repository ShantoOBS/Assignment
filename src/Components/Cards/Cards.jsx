import React from 'react';

export default function Cards({ step }) {
    
  const { id, title, desc } = step;

  return (
    <div className="flex flex-col w-full lg:max-w-[300px] ">
     
      <div className=''>
         <span className=" inline-block bg-gradient-to-r from-green-400 to-cyan-400 text-white text-sm font-semibold px-3 py-2 rounded-full my-4">
         {id}
      </span>
      </div>

      <div className="bg-gray-50 border border-gray-100 shadow-md rounded-2xl p-6 
                      hover:shadow-black 
                      
                      transition-shadow duration-300">
        <h3 className="text-lg text-gray-800 mb-2 font-bold">{title}</h3>
        <p className=" text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
