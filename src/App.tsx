import { BrowserRouter, Route, Routes } from "react-router-dom";
import SidebarContextProvider from "./context/SidebarContext";
import ThemeContextProvider from "./context/ThemeContext";
import MainLayout from "./layout/MainLayout";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import LedgerPage from "./pages/LedgerPage";
import RecordPage from "./pages/RecordPage";
import AdjustmentPage from "./pages/AdjustmentPage";
import AccountPage from "./pages/AccountPage";
import ArchivedPage from "./pages/ArchivedPage";
import RecordDetailPage from "./pages/RecordDetailPage";
import { AlertContextProvider } from "./context/AlertContext";
import ProtectedRoute from "./components/route/ProtectedRoute";
import { AuthContextProvicer } from "./context/AuthContext";
import LoginRoute from "./components/route/LoginRoute";

const App = () => {
  return (
    <ThemeContextProvider>
      <SidebarContextProvider>
        <AlertContextProvider>
          <AuthContextProvicer>
            <BrowserRouter>
              <Routes>
                <Route element={<LoginRoute />}>
                  <Route
                    path="/login"
                    element={<LoginPage></LoginPage>}
                  ></Route>
                </Route>
                <Route element={<ProtectedRoute />}>
                  <Route element={<MainLayout />}>
                    <Route path="/" element={<HomePage />}></Route>
                    <Route path="/ledger" element={<LedgerPage />}></Route>
                    <Route path="/archive" element={<ArchivedPage />}></Route>
                    <Route path="/record" element={<RecordPage />}></Route>
                    <Route
                      path="/adjustment"
                      element={<AdjustmentPage />}
                    ></Route>
                    <Route path="/account" element={<AccountPage />}></Route>
                    <Route
                      path="/record/:id"
                      element={<RecordDetailPage />}
                    ></Route>
                  </Route>
                </Route>
              </Routes>
            </BrowserRouter>
          </AuthContextProvicer>
        </AlertContextProvider>
      </SidebarContextProvider>
    </ThemeContextProvider>
  );
};

export default App;
