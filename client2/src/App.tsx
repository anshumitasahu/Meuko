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
          <Auth>
            <Routes>
              <Route path="/auth" element={<Login />} />
              <Route path="/customers" element={<Customer />} />
              <Route path="/distributors" element={<Distributor />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/createPrimaryOrder/:id" element={<CreatePrimaryOrder />} />
              <Route path="/createSecondaryOrder/:id" element={<CreateSecondaryOrder />} />
            </Routes>
          </Auth>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
