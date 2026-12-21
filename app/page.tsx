"use client";
import { useEffect } from "react";
export default function Academy(){
 useEffect(()=>{
  if(document.getElementById("academy-loader"))return;
  const script=document.createElement("script");
  script.id="academy-loader";
  script.src="/boot.js?v=8";
  document.body.appendChild(script);
 },[]);
 return <div id="academy"><div className="launch">Opening OpenFDE…</div></div>
}
