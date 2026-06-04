import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import ProtectedRoutes from './routes/ProtectedRoutes'
import Profile from './pages/Profile'

function App() {

  return (
    <>
      <Routes>
        <Route path='/login' element={<Login/>} />
        <Route 
          path='/profile'
          element={
            <ProtectedRoutes>
              <Profile/>
            </ProtectedRoutes>
          }
        />
      </Routes>
    </>
  )
}

export default App
