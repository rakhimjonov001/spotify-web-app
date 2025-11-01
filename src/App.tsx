import { Route, Routes } from "react-router"
import "./App.css"
import Layout from "./components/pages/Layouts/Layout"
import Login from "./components/pages/Login"
function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            path="/"
            element={
              <div>
                
              </div>
            }
          />


        </Route>
          <Route
            path="/login"
            element={<Login />}
          />
      </Routes>
    </>
  )
}

export default App
