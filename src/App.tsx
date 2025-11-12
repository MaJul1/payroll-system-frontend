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

const App = () => {
  return (
    <ThemeContextProvider>
      <SidebarContextProvider>
        <AlertContextProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<LoginPage></LoginPage>}></Route>
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />}></Route>
                <Route path="/ledger" element={<LedgerPage />}></Route>
                <Route path="/archive" element={<ArchivedPage />}></Route>
                <Route path="/record" element={<RecordPage />}></Route>
                <Route path="/adjustment" element={<AdjustmentPage />}></Route>
                <Route path="/account" element={<AccountPage />}></Route>
                <Route
                  path="/record/:id"
                  element={<RecordDetailPage />}
                ></Route>
              </Route>
            </Routes>
          </BrowserRouter>
        </AlertContextProvider>
      </SidebarContextProvider>
    </ThemeContextProvider>
  );
};

export default App;
