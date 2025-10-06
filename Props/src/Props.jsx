import React from "react";
import Child from "./Child";
import pic from "./assets/react.svg"
function name() {
    

    // let Title="Pras";
    // let brand="Zara";
    // let price=999;
    // let Dec="Good";
    
    // let clothes={
    //     title:"Pras",
    //     brand:"Zara",
    //     price:"999",
    //     dec:"Good"
    // }
    return(
        <>
        <h1>Props</h1>
        <Child title="React" brand="JS" price="1000" dec="Good"/>
        <Child title="Angular" brand="TS" price="2000" dec="Better"/>
        <Child title="Vue" brand="JS" price="1500" dec="Best"/>
        <img src={pic} alt="" />
        </>
    )
}
export default App;

