
import { useContext, useState } from 'react'
import {
  Button,
  Input,
  TextField,
  FieldError,
  Spinner,
  Alert
} from '@heroui/react'

import { useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, loginSchemaType } from '../../lib/Schema/Auth.Schema'
import { loginUser } from '../../services/auth.services'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'
import { TokenContext } from '../../components/context/TokenContext'

export default function Login() {

  const [sucssesmessage, setsucssesmessage] = useState("")
  const [errormessage, seterrormessage] = useState("")

  const navigate = useNavigate()

  const context = useContext(TokenContext)

  if (!context) return null

  const { setToken } = context

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<loginSchemaType>({

    resolver: zodResolver(loginSchema),
    mode: "all",

    defaultValues: {
      email: "",
      password: "",
    }
  })

  async function submitData(values: loginSchemaType) {

    setsucssesmessage("")
    seterrormessage("")

    try {

      const response = await loginUser(values)

      console.log(response)

      const token = response.data.data.token

      localStorage.setItem("userToken", token)

      setToken(token)

      toast.success(response.data.message, {
        duration: 4000,
        position: 'top-center',
        style: {
          backgroundColor: "green",
          color: "white"
        },
      })

      setTimeout(() => {
        navigate("/feed")
      }, 1500)

    } catch (error) {

      if (axios.isAxiosError(error)) {

        const message = error.response?.data?.message || "Login failed"

        console.log(message)

        toast.error(message, {
          duration: 4000,
          position: 'top-center',
          style: {
            backgroundColor: "red",
            color: "white"
          },
        })

      } else {

        toast.error("Something went wrong")

      }

    }
  }

  return (

    <main className='w-full flex justify-center'>

      <section className='w-full max-w-md bg-white p-8 rounded-2xl shadow-md'>

        <h1 className='text-4xl font-black text-main'>
          Welcome Back
        </h1>

        <p className='py-6 text-gray-500 mt-2'>
          Login to your account
        </p>

        {sucssesmessage && (

          <Alert status="success" className='bg-green-200'>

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

        <form
          onSubmit={handleSubmit(submitData)}
          className='flex flex-col gap-4 pt-6'
        >

          <TextField
            className="w-64"
            isInvalid={Boolean(errors.email)}
          >

            <Input
              {...register("email")}
              aria-label="Email"
              type='email'
              className="w-full"
              placeholder="Email"
            />

            <FieldError>
              {errors.email?.message}
            </FieldError>

          </TextField>

          <TextField
            className="w-64"
            isInvalid={Boolean(errors.password)}
          >

            <Input
              {...register("password")}
              aria-label="Password"
              type="password"
              className="w-full"
              placeholder="Password"
            />

            <FieldError>
              {errors.password?.message}
            </FieldError>

          </TextField>

          <Button
            type="submit"
            className="bg-main rounded-md w-full"
            isDisabled={isSubmitting}
          >

            {isSubmitting ?

              <div className='flex gap-2'>
                <Spinner className='text-white' />
                <p>Loading...</p>
              </div>

              :

              "Login"

            }

          </Button>

        </form>

      </section>

    </main>

  )
}
