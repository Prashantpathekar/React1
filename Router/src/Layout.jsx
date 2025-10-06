import React from "react";
import { Link,Outlet } from "react-router-dom";
import pic from './assets/f11.jpg'
function Layout(){
return(
    <>
 <header>
        <div className="h-20 w-20">
        <img src={pic} alt  style={{ width: "800px", height: "400px" }}  />
        <h1>this is a html</h1>
        </div>
        <nav>
            <ul>
            <li><Link to="/Home">Home</Link></li>
           <li><Link to="/About">About</Link></li>
             <li><Link to="/Service">Service</Link></li>
           <li><Link to="/Contact">Contact</Link></li>
           </ul>
        </nav>
    </header>
{}
{/* component will render here*/}
<Outlet/>
<h1>
    Footer part
</h1>

    </>
)
}
export default Layout;