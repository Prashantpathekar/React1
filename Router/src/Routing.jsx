import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Home";
import About from "./About";
import Service from "./Service";
import Contact from "./Contact";
import Layout from "./Layout";

const App=()=>{
return(
    <>
    <h1>Routing</h1>
 
 <Routes>
    <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}/>
        {/*<route path="/Home" element={<Home/>}/>*/}
        <Route path="/About" element={<About/>}/>
        <Route path="/Service" element={<Service/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="*" element={<h1>404 Error page not found</h1>}/>
    </Route>
  </Routes>
    </>
)
}
export default App;
