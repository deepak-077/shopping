import { useState } from "react"
import Checkout from "./Checkout"

const list=[
  {id:0, title:"Car", price:2000000, img:"car.png", quantity:1},
  {id:1, title:"Laptop", price:90000, img:"laptop.png", quantity:1},
  {id:2, title:"iPhone", price:83990, img:"mobile.png", quantity:1},
  {id:3, title:"Luggage", price:5000, img:"luggage.png", quantity:1},
  {id:4, title:"Radio", price:2000, img:"radio.png", quantity:1},
  {id:5, title:"Basketball", price:400, img:"basketball.png", quantity:1},
]

function Card({clicked, setClicked}){

  const [cart,setCart]=useState([]);
    
    return(
        <div>
            <div className="flex flex-col gap-2">
              <div className="size-10" onClick={()=>setClicked((prev)=>!prev)}>
                <img src="cart.png" alt="" />
              </div>

            <div className="flex flex-wrap gap-4 justify-center items-center">
              {list.map((item,index)=>(
                <div key={item.id} className=" flex flex-col justify-center items-center size-[300px] border border-amber-50 gap-2">
                  <img src={item.img} className="size-[200px]" alt="" />

                  <div className="flex gap-1 bg-amber-400 rounded-full p-1">
                    <span>{item.title}</span>
                    <span>{item.price}</span>

                  </div>
                  <div className="flex gap-3 justify-center">
                <button className="bg-amber-300 rounded-full text-black p-1" 
                
                onClick={ ()=> {
                    setCart( prev => {
                      const exist=prev.find(p => p.id===item.id);
                      if(exist){
                        return prev.map(p=>p.id===item.id ? {...p, quantity:p.quantity+1}:p)
                      }

                      else{
                        return [...prev,{...item,quantity:1}]
                      }
                    });
                    setClicked(true)
                }}>Add to cart</button>
                
                <button className="bg-lime-400 rounded-full text-black p-1">Buy Now</button>

            </div>
                  
                </div>
                
              ))}

            </div>
            
            
        </div>
        <div
        className={`
          fixed top-0 right-0 h-full w-80 shadow-lg z-50 transform transition-transform duration-300 bg-lime-300
          ${clicked ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <Checkout cart={cart} setCart={setCart} clicked={clicked} setClicked={setClicked}/>
      </div>

        </div>
        
    )

}
export default Card