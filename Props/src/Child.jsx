import React from "react";
//const Child=(props)=>
    const Child=( {title,brand,price,dec} )=>{
        //Destracturing
    // let {title,brand,price,dec} =Clothes
    return(
        <>
        <h1>{title}</h1>
        <h4>{brand}</h4>
        <h3>{price}</h3>
        <h4>{dec}</h4>
        </>
    )
}
export default Child;