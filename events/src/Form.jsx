import React from "react";
import { useState } from "react";
const App= () => {
    // const [name, setName] = useState("");
    // const [number, setAge] = useState("");
    // const [address, setAddress] = useState("");
    // const [department, setDepartment] = useState("");
    // const [salary, setSalary] = useState("");
    // const [status, setMarital] = useState("");


// let change= (e) => {
//     console.log(e.target.value);
//     setName(e.target.value);

const[formData,setFormData]=useState({
    name:"",
    number:"",
    address:"",
    department:"",
    salary:"",
    status:"",
})
let handleSubmit = (e) => {
    e.preventDefault();
}

let changeinp= (e) => {
    setFormData({
        ...formData,
        [e.target.name]:e.target.value})
}


return(
    <>
    {/* <img src={pic} alt="" style={{ width: "800px", height: "400px" }} /> */}
    <h1>form</h1>
    <h1>{formData.name}</h1>

    <form onSubmit={handleSubmit}>
        enter name <input type="text"  name='name' value={formData.name} placeholder="enetr your name"onChange={changeinp}/>  <br />
        enter age<input type="number" name='num' value={formData.age} onChange={changeinp}/>    <br />
        enter address<input type="text"  name='address'value={formData.address} onChange={changeinp}/>    <br />
        enter department<input type="text" name='department' value={formData.department} onChange={changeinp}/>   <br />
        enter salary<input type="number" name='salary' value={formData.salary} onChange={changeinp}/>      <br />
        marital status<input type="checkbox" name='status' value={formData.status} onChange={changeinp}/> <br />
 
        <button type="submit">sign up</button>
    </form>
    </>

)
        }
export default App;