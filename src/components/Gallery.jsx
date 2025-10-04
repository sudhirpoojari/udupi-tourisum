import React from 'react'
import slider1 from "/src/assets/img/2024112893.jpg"
import slider2 from "/src/assets/img/2024112884.jpg"
import slider3 from "/src/assets/img/2024112879.jpg"
import slider4 from "/src/assets/img/2024112873.jpg"
import slider5 from "/src/assets/img/2024112810.jpg"
import slider6 from "/src/assets/img/2018073075-1024x285.jpg"



export default function Gallery() {
  return (
    <div>

        <div className="snap-y p-2...">
            <div  className="snap-start scroll-ms-2 ...">
        <img  height="100%" width="100%" src={slider1} />
        <p className=' text-center text-3xl bg-gradient-to-br  text-shadow-cyan-50'>Kapu light house</p>
        </div>
         

        </div>


       

<div className='flex flex-row flex-12 p-2'>

    <div className="h-48 w-full touch-auto overflow-auto ...">
  <img className="h-auto w-[150%] max-w-none" src={slider1}/>
</div>
<div className="h-48 w-full touch-none overflow-auto ...">
  <img className="h-auto w-[150%] max-w-none" src={slider2}/>
</div>
<div className="h-48 w-full touch-pan-x overflow-auto ...">
  <img className="h-auto w-[150%] max-w-none" src={slider3} />
</div>
<div className="h-48 w-full touch-pan-y overflow-auto ...">
  <img className="h-auto w-[150%] max-w-none" src={slider4}/>
</div>


</div>



    </div>
  )
}
