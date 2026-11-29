
import axios from "axios";
import { loginSchemaType, RegisterSchemaType } from "../lib/Schema/Auth.Schema";

const baseurl = import.meta.env.VITE_BASE_URL;

// Register API
export async function registerUser(FormData: RegisterSchemaType) {

  const Data = await axios.post(
    `${baseurl}/users/signup`,
    FormData
  );

  return Data;
}

// Login API
export async function loginUser(FormData: loginSchemaType) {

  const Data = await axios.post(
    `${baseurl}/users/signin`,
    FormData
  );

  return Data;
}
