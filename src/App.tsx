import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import AuthLayout from "./layouts/AuthLayout";
import LoginForm from "./pages/Login";

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout/>}>
          <Route path="/login" element={<LoginForm/>}></Route>
        </Route>

        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />}></Route>
        </Route>
      </Routes>    
    </BrowserRouter>
    </>
  );
}

export default App;
