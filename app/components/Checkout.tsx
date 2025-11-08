"use client"
import { useState } from "react"
function Checkout({cart, setCart, clicked , setClicked}){
    const total=cart.reduce((sum,item)=>sum+item.price * item.quantity, 0)

    function increment (id) {
        setCart(prev=>prev.map(item=>item.id === id ? {...item, quantity:item.quantity+1} :item))
    }

    function decrement (id) {
        setCart(prev=>prev.map(item =>item.id===id ? {...item, quantity:item.quantity-1} : item))
    }

    return (
        <div className="h-screen w-[400px]">
            <div className="flex flex-col items-center ">
                <button onClick={()=>setClicked(false)}>X</button>
                <h1 className="font-bold text-2xl text-center"> Checkout </h1>

                {cart.length===0? (
                    <h1> Your Cart is Empty</h1>
                ):(
                    <div>
                        {cart.map((item,idx)=>(
                            <div className=" flex border ">
                    <img className="size-5 " src={item.img} alt="title" />
                    <div className="flex flex-col">
                        <h1>{item.title}</h1>
                        <h1>{item.price}</h1>

                        <div className="flex gap-1 ">
                            <button className="bg-black text-white size-5 rounded-full " onClick={()=>decrement(item.id)}> - </button>
                            <span className="bg-black text-white rounded-full text-center size-5 ">{item.quantity}</span>
                            <button className="bg-black text-white size-5 rounded-full " onClick={()=>increment(item.id)}> + </button>
                        </div>
                        
                    </div>
                    <button className=" bg-red-400" onClick={()=>setCart(()=>cart.filter(a=>a.id!==item.id))}>remove</button>


                </div>
                            
                        ))}
                    </div>
                )}
                
                
                
                
            </div>
            <h1>
                total = {total}
            </h1>


        </div>
    )

}
export default Checkout