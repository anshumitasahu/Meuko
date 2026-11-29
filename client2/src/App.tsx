import { BrowserRouter, Route, Routes } from "react-router-dom"
import Customer from "./components/pages/Customer"
import Distributor from "./components/pages/Distributor"
import NavBar from "./components/ui/layout/NavBar"
import Login from "./components/authPages/Login"
import CreatePrimaryOrder from "./components/pages/CreatePrimaryOrder"
import CreateSecondaryOrder from "./components/pages/CreateSecondaryOrder"
import Orders from "./components/pages/Order/Order"
import Auth from "./components/authPages/Auth"

function App() {

  return (
    <>
      <div>
        <BrowserRouter>
          <NavBar />
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/customers" element={<Auth><Customer /></Auth>} />
            <Route path="/distributors" element={<Auth><Distributor /></Auth>} />
            <Route path="/orders" element={<Auth><Orders /></Auth>} />
            <Route path="/createPrimaryOrder/:id" element={<Auth><CreatePrimaryOrder /></Auth>} />
            <Route path="/createSecondaryOrder/:id" element={<Auth><CreateSecondaryOrder /></Auth>} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
