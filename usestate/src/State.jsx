import React from 'react' 
import { useState } from 'react'
const State = () => {
    const [count, setCount] = useState(0);
const {Myname,setmyname}= useState("Ankit");
//let count =0;
//let myname="Ankit";

let changeName=()=>{
    setmyname("Ankit Kumar");
}
let increment=()=>{
    setCount(count+1);
}

    return (
        <>
<h1>my name is prashant</h1>
        </>
            )
        }