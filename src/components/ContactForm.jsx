import {useState} from "react"

function ContactForm(){

const[form,setForm]=useState({
name:"",
email:"",
message:""
})

const handleChange=(e)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const handleSubmit=(e)=>{

e.preventDefault()

if(!form.name || !form.email || !form.message){
alert("Please fill all fields")
return
}

alert("Form Submitted Successfully")

setForm({
name:"",
email:"",
message:""
})

}

return(

<div className="page">

<h1>Contact Us</h1>

<form onSubmit={handleSubmit} className="form">

<input
type="text"
name="name"
placeholder="Name"
value={form.name}
onChange={handleChange}
/>

<input
type="email"
name="email"
placeholder="Email"
value={form.email}
onChange={handleChange}
/>

<textarea
name="message"
placeholder="Message"
value={form.message}
onChange={handleChange}
/>

<button type="submit">Submit</button>

</form>

</div>

)

}

export default ContactForm