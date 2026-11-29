
import type React from "react";
import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

import type { userProfileType } from "../../types/user.types";
import { getMyProfile } from "../../services/profile.services";

export type UserContextType = {
  userDetails: userProfileType | null;
  setuserDetails: Dispatch<SetStateAction<userProfileType | null>>;
};

export const UserContext = createContext<UserContextType | null>(null);

export default function UserContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [userDetails, setuserDetails] = useState<userProfileType | null>(null);

  const [token, setToken] = useState<string | null>(
    localStorage.getItem("userToken")
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem("userToken"));
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  async function getUserProfile() {
    try {
      const { data } = await getMyProfile();

      console.log(data.data.user);
      setuserDetails(data.data.user);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (token) {
      getUserProfile();
    } else {
      setuserDetails(null);
    }
  }, [token]);

  return (
    <UserContext.Provider value={{ userDetails, setuserDetails }}>
      {children}
    </UserContext.Provider>
  );
}
