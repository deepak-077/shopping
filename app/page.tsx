"use client"
import Card from "./components/Card";
import { useState } from "react";

export default function Home() {

  const [clicked, setClicked]=useState(false);
  return (
    <div className="flex  items-center bg-black h-screen ">
      <div className="border-2 p-4 flex justify-center items-center">
        <Card clicked={clicked} setClicked={setClicked}/>

      </div>
      


    </div>
  );
}
