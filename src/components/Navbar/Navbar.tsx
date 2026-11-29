
import React, { useContext } from 'react'
import { useNavigate, Link, useLocation } from 'react-router'
import logo from "../../assets/download.svg"
import { Button, Dropdown, Label, Tabs } from '@heroui/react'
import { House, User, Settings, MessageCircle } from 'lucide-react'
import { TokenContext } from '../context/TokenContext'
import {UserContext} from '../context/UserContext'

export default function Navbar() {

  // User Context
  const userContext = useContext(UserContext)

  // Token Context
  const tokenContext = useContext(TokenContext)

  const navigate = useNavigate()
  const location = useLocation()

  if (!userContext || !tokenContext) return null

  const { userDetails } = userContext
  const { setToken } = tokenContext

  function logout() {
    localStorage.removeItem("userToken")
    setToken(null)
    navigate("/auth/login")
  }

  const selectedTab =
    location.pathname === "/feed" ? "feed" :
    location.pathname === "/profile" ? "profile" :
    location.pathname === "/notification" ? "notifications" :
    undefined

  return (
    <nav className='bg-gray-300 py-5'>

      <div className='container mx-auto flex justify-between items-center'>

        {/* Logo */}
        <div className='nav-logo'>
          <img src={logo} width={100} alt="logo" />
        </div>

        {/* Navigation Links */}
        <div className="nav-links">

          <Tabs
            selectedKey={selectedTab}
            className="w-full max-w-md"
          >
            <Tabs.ListContainer>
              <Tabs.List aria-label="Navigation">

                <Tabs.Tab id="feed">
                  <Link to="/feed" className="flex items-center gap-2">
                    <House />
                    Feed
                  </Link>
                  <Tabs.Indicator />
                </Tabs.Tab>

                <Tabs.Tab id="profile">
                  <Link to="/profile" className="flex items-center gap-2">
                    <User />
                    Profile
                  </Link>
                  <Tabs.Indicator />
                </Tabs.Tab>

                <Tabs.Tab id="notifications">
                  <Link to="/notification" className="flex items-center gap-2">
                    <MessageCircle />
                    Notifications
                  </Link>
                  <Tabs.Indicator />
                </Tabs.Tab>

              </Tabs.List>
            </Tabs.ListContainer>
          </Tabs>

        </div>

        {/* Dropdown */}
        <div className="nav-actions">

          <Dropdown>

            <Button aria-label="Menu" variant="primary">

              <div className="w-8 h-8">
                <img
                  src={userDetails?.photo}
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {userDetails?.name}

            </Button>

            <Dropdown.Popover>

              <Dropdown.Menu onAction={(key) => {

                if (key === "logout") {
                  logout()
                }

                if (key === "profile") {
                  navigate("/profile")
                }

                if (key === "settings") {
                  navigate("/settings")
                }

              }}>

                <Dropdown.Item id="profile" textValue="profile">
                  <User />
                  <Label>Profile</Label>
                </Dropdown.Item>

                <Dropdown.Item id="settings" textValue="settings">
                  <Settings />
                  <Label>Settings</Label>
                </Dropdown.Item>

                <Dropdown.Item id="logout" textValue="logout" variant="danger">
                  <Label>Logout</Label>
                </Dropdown.Item>

              </Dropdown.Menu>

            </Dropdown.Popover>

          </Dropdown>

        </div>

      </div>

    </nav>
  )
}
