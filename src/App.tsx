import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/Login";
import Bonus from "./pages/Bonus";
import Ledger from "./pages/Ledger";
import Deduction from "./pages/Deduction";
import Account from "./pages/Account";
import Employee from "./pages/Employee";
import Record from "./pages/Record";

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout/>}>
          <Route path="/login" element={<Login/>}></Route>
        </Route>

        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />}></Route>
          <Route path="/ledger" element={<Ledger />}></Route>
          <Route path="/bonus" element={<Bonus />}></Route>
          <Route path="/deductions" element={<Deduction />}></Route>
          <Route path="/account" element={<Account />}></Route>
          <Route path="/employee" element={<Employee />}></Route>
          <Route path="/record" element={<Record />}></Route>
        </Route>
      </Routes>    
    </BrowserRouter>
    </>
  );
}

export default App;
