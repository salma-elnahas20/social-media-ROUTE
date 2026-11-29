
import React, { useRef, useState } from 'react'
import { Button, Input, Select, ListBox, TextField, FieldError, Spinner ,Alert} from '@heroui/react'
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, RegisterSchemaType } from '../../lib/Schema/Auth.Schema'
import { registerUser } from '../../services/auth.services'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'


export default function Register() {
const[sucssesmessage,setsucssesmessage]= useState("");
const[errormessage,seterrormessage]= useState("");

const navigate = useNavigate()

  const { register, handleSubmit, control, formState: { errors ,isSubmitting } } = useForm<RegisterSchemaType>({
    
    resolver:zodResolver(registerSchema),
     mode: "all",
    defaultValues: {
      
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: ""
    }
  })

 async function submitData(values: RegisterSchemaType) {
    setsucssesmessage("");
  seterrormessage("");

    console.log(values)
    try {
      const response = await registerUser(values);
       console.log(response);
       //mesage 
         console.log(response.data.message);
          // setsucssesmessage(response.data.message)
          toast.success(response.data.message, {
            duration: 4000,
             position: 'top-center',

  // Styling
  style: {backgroundColor:"green",color:"white"},
 })

 setTimeout(() => {
   navigate("/auth/login");
 }, 1500);


    } catch (error) {
      if(axios.isAxiosError(error)){
        console.log(error.response?.data?.message)
       // seterrormessage(error.response?.data?.message)
         toast.success(error.response?.data?.message, {
            duration: 4000,
             position: 'top-center',

  // Styling
  style: {backgroundColor:"red",color:"white"},
 })

       
      }
    }
  }


  return (
    <main className='w-full flex justify-center'>
      <section className='w-full max-w-md bg-white p-8 rounded-2xl shadow-md'>

        <h1 className='text-4xl font-black text-main'>
          Create New Account
        </h1>

        <p className='py-6 text-gray-500 mt-2'>
          It is quick and easy
        </p>
        { sucssesmessage && (<Alert  status="success" className='bg-green-200'>
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>{sucssesmessage}</Alert.Title>
          
        </Alert.Content>
      </Alert> 
     )}

      {errormessage && (
  <Alert status="danger" className="bg-red-200">
    <Alert.Indicator />
    <Alert.Content>
      <Alert.Title>{errormessage}</Alert.Title>
    </Alert.Content>
  </Alert>
)}

        <form onSubmit={handleSubmit(submitData)} className='flex flex-col gap-4 pt-6'>

          <TextField className="w-64" isInvalid={Boolean(errors.name)}>
            <Input {...register("name")}
              aria-label="Full Name" className="w-full" placeholder="Full Name" />
            <FieldError>{errors.name?.message}</FieldError>
          </TextField>

          <TextField className="w-64" isInvalid={Boolean(errors.username)}>
            <Input {...register("username")} aria-label="User Name" className="w-full" placeholder="User Name" />
            <FieldError>{errors.username?.message}</FieldError>
          </TextField>

          <TextField className="w-64" isInvalid={Boolean(errors.email)}>
            <Input {...register("email")} aria-label="Email" type='email' className="w-full" placeholder="Email" />
            <FieldError>{errors.email?.message}</FieldError>
          </TextField>
<Controller
  name="gender"
  control={control}
  render={({ field }) => (
    <Select
      aria-label="Select Gender"
      className="w-full"
      selectedKey={field.value}
      onSelectionChange={field.onChange}
    >
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>

      <Select.Popover>
        <ListBox aria-label="Gender Options">
          <ListBox.Item id="male" textValue="Male">
            Male
            <ListBox.ItemIndicator />
          </ListBox.Item>

          <ListBox.Item id="female" textValue="Female">
            Female
            <ListBox.ItemIndicator />
          </ListBox.Item>
        </ListBox>
      </Select.Popover>
    </Select>
  )}
/>

<FieldError>{errors.gender?.message}</FieldError>

          <TextField className="w-64" isInvalid={Boolean(errors.dateOfBirth)}>
            <Input {...register("dateOfBirth")} aria-label="Date of Birth" type="date" className="w-full" />
            <FieldError>{errors.dateOfBirth?.message}</FieldError>
          </TextField>

          <TextField className="w-64" isInvalid={Boolean(errors.password)}>
            <Input {...register("password")} aria-label="Password" type="password" className="w-full" placeholder="Password" />
            <FieldError>{errors.password?.message}</FieldError>
          </TextField>

          <TextField className="w-64" isInvalid={Boolean(errors.rePassword)}>
            <Input {...register("rePassword")} aria-label="Confirm Password" type="password" className="w-full" placeholder="Confirm Password" />
            <FieldError>{errors.rePassword?.message}</FieldError>
          </TextField>

          <Button type="submit" className="bg-main rounded-md w-full">
           {isSubmitting ? <div className='flex gap-2'><Spinner className='text-white'/><p>Loading...</p></div>:"Created New Account"}
          </Button>

        </form>
      </section>
    </main>
  )
}
