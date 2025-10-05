import React from 'react'

export default function Contact() {
  return (
    <div className=''>

<div className='text-2xl text-center pt-2'>
      <p>Contact Us</p>
    <p>Have queries? We’d love to hear from you!
    Drop us a message here.</p>

    <p>Your Details</p>

</div>
{/*
<div className="grid grid-cols-6 gap-4 bg-amber-100">
  <div className="col-span-4 col-start-2 ... bg-amber-200 ">01</div>
  <div className="col-start-1 col-end-3 ...  bg-amber-300">02</div>
  <div className="col-span-2 col-end-7 ...  bg-amber-400">03</div>
  <div className="col-start-1 col-end-7 ...  bg-amber-500">04</div>
</div> */ }

<div className="grid grid-cols-6 gap-4 gap-x-6 gap-y-8 bg-blue-100">
  <div className="col-span-4 col-start-2 ... bg-blue-100 ">    
    <div className='grid grid-cols-2 gap-2'>      
      <div className=''>    
        <label className="block  font-medium text-gray-900">First Name</label>
           <div className="mt-2">

  <input id="first-name" type="text" name="first-name" autocomplete="given-name" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />

           </div>
       

      </div>
      <div className="">
      <label className="">Last Name</label>
      <div className="mt-2">
  <input id="first-name" type="text" name="first-name" autocomplete="given-name" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
         

      </div>
      </div>
    </div>

    <div className='grid grid-cols-2 gap-2'>      
      <div className="">
        <label className="">Email Address</label>

        <div className="mt-2">
        <input id="first-name" type="text" name="first-name" autocomplete="given-name" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
        </div>
      </div>
      <div className="mt-2">
         <label className="">Telephone Number</label>
      <div className="">
           <input id="first-name" type="text" name="first-name" autocomplete="given-name" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />

      </div>
      </div>
    </div>

     <div className='grid grid-cols-2 mt-2 gap-4'>      
      <div className="">

        <label className="">Your Message</label>
   <div className="mt-2">
            <textarea id="about" name="about" rows="3" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"></textarea>
          </div>

      </div>
      <div className=''>
         <div className="sm:col-span-3">
          <label for="first-name" className="block text-sm/6 font-medium text-gray-900">Remarks</label>
          <div className="mt-2">
            <input id="first-name" type="text" name="first-name" autocomplete="given-name" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
          </div>
        </div>

      </div>
    </div>

    
  </div> 

  <div className="col-span-4 col-start-4 ">
     
     <button className="rounded-xl bg-cyan-500 py-2.5 pr-3.5 pl-3.5 outline-2 outline-offset-4 shadow-lg shadow-cyan-500/50">Submit</button>

     



  </div>
  
</div>




  <div className="grid grid-cols-16 gap-4 mt-2 bg-blue-100">
  
  
</div>



  
 


    </div>
  )
}
