
import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";

import AuthLayouts from "./Layouts/AuthLayouts";
import MainLayouts from "./Layouts/MainLayouts";

import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Newsfeed from "./pages/Newsfeed/Newsfeed";
import Profile from "./pages/Profile/Profile";
import Notification from "./pages/Notification/Notification";
import Notfound from "./pages/Notfound/Notfound";
import { Toaster } from "react-hot-toast";
import AppProtectedRoute from "./components/protected routers/AppProtectedRoute";
import AuthProtectedRoute from "./components/protected routers/AuthProtectedRoute";
import PostDetails from "./components/PostDetails/PostDetails";


export default function App() {
  const routes = createBrowserRouter([
    {
      path: "/auth",
      element:<AuthProtectedRoute><AuthLayouts /></AuthProtectedRoute> ,
      children: [
        { index: true, element: <Navigate to="login" /> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> }
      ]
    },
    {
      path: "/",
      element:<AppProtectedRoute><MainLayouts /></AppProtectedRoute> ,
      children: [
        { index: true, element: <Navigate to="feed" /> },
        { path: "feed", element: <Newsfeed /> },
        { path: "profile", element: <Profile /> },
        { path: "notification", element: <Notification /> },
        { path: "PostDetails/:id", element: <PostDetails /> },
        

      ]
    },
    {
      path: "*",
      element: <Notfound />
    }
    
  ]);
  
  return (
  <>
    <Toaster position="top-center" />
    <RouterProvider router={routes} />
  </>
);
}
