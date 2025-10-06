



//Que . 2 => make a counter app with reset button that sets the count back to 0

// import { useState } from 'react';
// const Test=()=> {
//   const [count, setCount] = useState(0);
//     return (
//     <div>
//       <h1>Counter App</h1>
//       <p>Count: {count}</p>
//         <button onClick={() => setCount(count + 1)}>Increment</button>
//         <button onClick={() => setCount(count - 1)}>Decrement</button>
//         <button onClick={() => setCount(0)}>Reset</button>
//     </div>
//   );
// }
// export default Test;




//  Que 3 => create a list of 5 numbers [1,2,3,4,5] using map(). display them but multiply each by 2 with react
// import React from 'react';
//  function App() {
//   const numbers = [1, 2, 3, 4, 5];

//   return (
//     <div className="flex flex-col items-center p-6">
//       <h1 className="text-2xl font-bold mb-4">Numbers Multiplied by 2</h1>
//       <ul className="list-disc text-lg">
//         {numbers.map((num, index) => (
//           <li key={index}>{num * 2}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;



//que 5 => create a compnent where you have an input box and a button "add". when you type in the
 //input box and click on add, it should add the item to  list below. use state to manage the list
import { useState } from 'react';
const Test=()=> {
  const [inputValue, setInputValue] = useState('');
  const [items, setItems] = useState([]);
    return (
    <div>
      <h1>Item Adder</h1>
        <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
        />
        <button
            onClick={() => {
                setItems([...items, inputValue]);
                setInputValue('');
            }}          
        >Add</button>
        <ul>
            {items.map((item, index) => (   
                <li key={index}>{item}</li>
            ))}
        </ul>       
    </div>
);
}
export default Test;


// // que 4 => make two button  red and green and a box change the bgcolor on clicking the button ?
// import React from "react";

// import React, { useState } from "react";

// function Color() {
//   const [bgColor, setBgColor] = useState("white");

//   return <>
//     <div className="flex1">
//       <div
//         className="w"
//         style={{ backgroundColor: bgColor }}
//       ></div>

//       <div className="flex gap-4">
//         <button
//           onClick={() => setBgColor("red")}
//           className="px "
//         >
//           Red
//         </button>
//         <button
//           onClick={() => setBgColor("green")}
//           className="px"
//         >
//           Green
//         </button>
//       </div>
//     </div>
  
//   </>
// }
// export default Test;