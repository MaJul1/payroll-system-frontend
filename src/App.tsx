import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/Login";
import Adjustment from "./pages/Adjustment/Adjustment";
import Ledger from "./pages/Ledger";
import Account from "./pages/Account";
import Record from "./pages/Record";
import ThemeProvider from "./context/ThemeContext";
import NotFound from "./pages/NotFound";
import AdjustmentView from "./pages/Adjustment/AdjustmentView";

function App() {

  return (
    <>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />}></Route>
            </Route>

            <Route element={<MainLayout />}>
              <Route path="/" element={<Dashboard />}></Route>
              <Route path="/ledger" element={<Ledger />}></Route>
              <Route path="/bonus" element={<Adjustment type='bonus'/>}></Route>
              <Route path="/deductions" element={<Adjustment type='deduction' />}></Route>
              <Route path="/account" element={<Account />}></Route>
              <Route path="/record" element={<Record />}></Route>
              <Route path="/bonus/:id" element={<AdjustmentView></AdjustmentView>}></Route>
              <Route path="/deductions/:id" element={<AdjustmentView></AdjustmentView>}></Route>
            </Route>

            <Route path="*" element={<NotFound></NotFound>}></Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </>
  );
}

export default App;
