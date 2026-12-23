"use client"

export default function contact(){
  return(<div>
    <h1>this an contact function</h1>
    <button onClick={()=>{
      alert("just for an demo purpose")
    }} className="rounded-lg bg-amber-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-amber-950 focus:outline-none focus:ring-4 focus:ring-blue-300">
click me 
    </button>
  </div>)
}