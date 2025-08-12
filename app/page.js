// "use client"
// import React from 'react'
// import { useState } from 'react'

// const page = () => {
//   const [title, settitle] = useState("")
  

//   return (
//    <>
//    <form>
// <input type='text'
// className='border-2 px-4 py-2'
// value={title}
// onChange={(e)=>{

// settitle(e.target.value)


// }}


// />

//    </form>

   
//    </>
//   )
// }

// export default page
"use client"
import React, { useState } from 'react'


const page = () => {
  let val=""
  const [show, setshow] = useState("")
  function input(e){

if(e !=0){

    setshow((prev)=>prev+e);

}
else{

setshow("error")

}


    
  }
function equal(){

  setshow((prev)=>eval(prev))


}
function erase(){

setshow("");


}




  return (
    <div className='flex  justify-center h-[100%] w-[100%] align  '>

 <>
    <div className=' h-[50%] w-[30%] bg-slate-300 items-center justify-center p-2'>

<div className=''>
<div> <input type='text' placeholder='Enter Your Value  ' className='bg-white text-shadow-black  text-2xl w-[100%] font-normal  ' value={show}
onChange={(e)=>{
setshow(e.target.value);

}}

/></div>

<div className='text-center  '>
<div>
<button className='px-4 py-2 text-2xl border-2 m-2  bg-white font-bold rounded-2xl border-none ' onClick={()=>{
 
 input(1);

}}  >1</button>
<button className='px-4 py-2 text-2xl border-2 m-2  bg-white font-bold rounded-2xl border-none ' onClick={()=>{

input(2)

}} >2</button>
<button className='px-4 py-2 text-2xl border-2 m-2 bg-white font-bold rounded-2xl border-none  ' onClick={()=>{

input(3)

}} >3</button>
<button className='px-4 py-2 text-2xl border-2 m-2  bg-white font-bold rounded-2xl border-none ' onClick={()=>{

input('+')

}} >+</button>
<br/>
</div> 
<div>
<button className='px-4 py-2 text-2xl border-2 m-2 bg-white font-bold rounded-2xl border-none  ' onClick={()=>{

input(4)

}} >4</button>
<button className='px-4 py-2 text-2xl border-2 m-2 bg-white font-bold rounded-2xl border-none  ' onClick={()=>{

input(5)

}} >5</button>
<button className='px-4 py-2 text-2xl border-2 m-2  bg-white font-bold rounded-2xl border-none ' onClick={()=>{

input(6)

}} >6</button>
<button className='px-4 py-2 text-2xl border-2 m-2 bg-white font-bold rounded-2xl border-none  ' onClick={()=>{

input('*')

}} >*</button>
<br/>
</div>
<div>
<button className='px-4 py-2 text-2xl border-2 m-2 bg-white font-bold rounded-2xl border-none  'onClick={()=>{

input(7)

}}  >7</button>
<button className='px-4 py-2 text-2xl border-2 m-2  bg-white font-bold rounded-2xl border-none ' onClick={()=>{

input(8)

}} >8</button>
<button  className='px-4 py-2 text-2xl border-2 m-2 bg-white font-bold rounded-2xl border-none  'onClick={()=>{

input(9)

}} >9</button>
<button  className='px-4 py-2 text-2xl border-2 m-2  bg-white font-bold rounded-2xl border-none 'onClick={()=>{

input('/')

}} >/</button>
<br/>
</div>
<div>
<button className='px-4 py-2 text-2xl border-2 m-2 bg-white font-bold rounded-2xl border-none  ' onClick={()=>{

input(0)

}} >0</button>
<button className='px-4 py-2 text-2xl border-2 m-2  bg-white font-bold rounded-2xl border-none ' onClick={()=>{

erase();

}} >c</button>
<button  className='px-4 py-2 text-2xl border-2 m-2 bg-white font-bold rounded-2xl border-none  'onClick={()=>{

input('-')

}} >-</button>
<button  className='px-4 py-2 text-2xl border-2 m-2  bg-white font-bold rounded-2xl border-none 'onClick={()=>{

equal();

}} >=</button>
<br/>
</div>



</div>


</div>


    </div>


    
    </>

    </div>


   


  )
}

export default page