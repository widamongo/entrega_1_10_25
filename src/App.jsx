import Login from "./pages/login"
import Register from "./pages/register"
import Dashboard from "./pages/dasboard"
import { Routes, Route, Navigate } from "react-router-dom"
import { useState, useEffect } from "react"



function App() {
  let [isAuthenticated, setIsAuthenticate] = useState(localStorage.getItem('isAuthenticated')== "true")
  let [userName, setUserName,] = useState(localStorage.getItem('userName')|| '' )
  //console.log("usuario Logueado "+isAuthenticate)
  useEffect(()=>{
    localStorage.setItem('isAuthenticated',isAuthenticated)
    localStorage.setItem('userName',userName)
  },[isAuthenticated, userName])
  let handleLogin = (userName) => {
    setIsAuthenticate(true); //token de autorizacion
    setUserName(userName)
  }
  let handleLogOut  = () => {
    setIsAuthenticate(false); //token de autorizacion
    setUserName('')
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('userName')
  }
  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to = "/Dashboard"/> : <Login onLogin={handleLogin} />} />
      <Route path="/Register" element={isAuthenticated ? <Navigate to = "/Dashboard"/> : <Register />} />
      <Route path="/Dashboard" element={isAuthenticated ? <Dashboard user={userName} onLogOut={handleLogOut}/> : <Navigate to = "/login"/>} />
      <Route path="/*" element={<Login onLogin={handleLogin}/>} />
    </Routes>
  )
}

export default App
