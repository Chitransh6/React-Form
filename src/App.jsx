import React from "react"
import {useForm} from "react-hook-form"
import './App.css'

function App() {
   const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

 async function Submit(data){
    await new Promise((resolve) => setTimeout(resolve,5000));
      console.log(data);
  }

  return (
    <>
   <form onSubmit={handleSubmit(Submit)}>

    <label>firstName</label>
    <input className={errors.firstName ? 'input' : ""} type="text" {...register("firstName",
      {
        required:{value : true , message : "firstName is required"},
       maxLength :{value : 15, message : "max length is 8"},
        minLength :{value : 3, message : "min length is 3"} 
        
        })} />

    {errors.firstName ? <p className="message-class">{errors.firstName.message}</p> : ""}
   <br />
   <br />

    <label>LastName</label>
    <input className={errors.LastName ? 'input' : ""} type="text" {...register("LastName",
      {
        required:{value : true , message : "LastName is required"},
       maxLength :{value : 8, message : "max length is 8"},
        minLength :{value : 3, message : "min length is 3"} 
        
        })} />

    {errors.LastName ? <p className="message-class">{errors.LastName.message}</p> : ""}
   <br />
   <br />

    <label>mobile No.</label>
     <input className={errors.MobileNumber ? 'input' : ""} type="text" {...register("MobileNumber",
      {
        required:{value : true , message : "MobileNumber is required"},
       maxLength :{value : 10, message : "max length is 10"},
        minLength :{value : 10, message : "min length is 10"} 
        
        })} />

    {errors.MobileNumber ? <p className="message-class">{errors.MobileNumber.message}</p> : ""}
  <br />
  <br />

    <input 
    type="submit"
    disabled = {isSubmitting}
    value={isSubmitting ? "submitting..." : "Submit" }
    
    {...register("submit")} />


   </form>
    </>
  )
}

export default App
