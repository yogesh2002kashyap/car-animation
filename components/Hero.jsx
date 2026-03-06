"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Hero(){

const heroRef = useRef(null)
const carRef = useRef(null)
const statsRef = useRef([])

useEffect(()=>{

/* CAR SCROLL ANIMATION */

gsap.to(carRef.current,{
x: window.innerWidth * 0.9,
ease:"none",

scrollTrigger:{
trigger: heroRef.current,
start:"top top",
end:"+=1200",
scrub:1,
pin:true
}

})

/* STATS APPEAR AFTER SCROLL */

gsap.from(statsRef.current,{
opacity:0,
y:80,
stagger:0.3,
duration:1,

scrollTrigger:{
trigger: heroRef.current,
start:"bottom center"
}

})

},[])

return(

<div>

{/* HERO */}

<section
ref={heroRef}
className="h-screen relative overflow-hidden"
>

{/* BACKGROUND SPLIT */}

<div className="absolute inset-0 flex">

<div className="w-1/2 bg-[#19d67b]"></div>
<div className="w-1/2 bg-black"></div>

</div>

{/* HEADLINE */}

<h1 className="absolute w-full text-center top-1/2 -translate-y-1/2 text-[160px] font-bold tracking-[0.25em] text-white">

WELCOME ITZFIZZ

</h1>

{/* CAR */}

<img
ref={carRef}
src="/car.png"
className="absolute top-1/2 -translate-y-1/2 left-[-500px] w-[520px] drop-shadow-2xl"
/>

</section>

{/* STATS SECTION */}

<div className="bg-gray-200 py-20 flex flex-wrap justify-center gap-10">

<div
ref={el=>statsRef.current[0]=el}
className="bg-lime-400 p-8 rounded-xl w-72 text-center"
>
<h2 className="text-5xl font-bold">58%</h2>
<p>Increase in pick up point use</p>
</div>

<div
ref={el=>statsRef.current[1]=el}
className="bg-gray-800 text-white p-8 rounded-xl w-72 text-center"
>
<h2 className="text-5xl font-bold">27%</h2>
<p>Increase in pick up point use</p>
</div>

<div
ref={el=>statsRef.current[2]=el}
className="bg-sky-400 p-8 rounded-xl w-72 text-center"
>
<h2 className="text-5xl font-bold">23%</h2>
<p>Decrease in customer phone calls</p>
</div>

<div
ref={el=>statsRef.current[3]=el}
className="bg-orange-500 p-8 rounded-xl w-72 text-center"
>
<h2 className="text-5xl font-bold">40%</h2>
<p>Decrease in support tickets</p>
</div>

</div>

</div>

)

}