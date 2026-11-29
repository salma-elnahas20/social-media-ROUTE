
import * as z from "zod";

export const registerSchema = z.object({
    name: z.string().nonempty("Name is Required").min(3, "min chars is 3").max(10, "max chars is 10"),

    username: z.string().nonempty("User Name is Required").min(3, "min chars is 3").max(10, "max chars is 10"),

    email: z.string().nonempty("Email is Required").email("Email is not valid"),

    dateOfBirth: z.string()
        .nonempty("Date of Birth is Required")
        .refine((data) => {
            const currentYear = new Date().getFullYear();
            const userYear = new Date(data).getFullYear();
            const age = currentYear - userYear;
            return age >= 18;
        }, "User must be older than 18"),

    gender: z.string().nonempty("Gender is Required"),

    password: z.string().nonempty("Password is Required").min(3, "min chars is 3").max(10, "max chars is 10").regex(
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/,
    "Password must contain uppercase, lowercase, number, special character and at least 8 characters"
  ),

    rePassword: z.string().nonempty("Repassword is Required")
})
.refine(
    (data) => {
        return data.password === data.rePassword;
    },
    { path: ["rePassword"], message: "Password Not Match" }
);
 export type RegisterSchemaType =z.infer<typeof registerSchema>

 
// login

export const loginSchema = z.object({
    

    email: z.string().nonempty("Email is Required").email("Email is not valid"),


    password: z.string().nonempty("Password is Required").min(3, "min chars is 3").max(10, "max chars is 10").regex(
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/,
    "Password must contain uppercase, lowercase, number, special character and at least 8 characters"
  ),

   
})


 export type loginSchemaType =z.infer<typeof loginSchema>