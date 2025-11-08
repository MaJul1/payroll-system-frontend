import ThemeContextProvider from "./context/ThemeContext";
import MainLayout from "./layout/MainLayout";
import LoginPage from "./pages/LoginPage";

const App = () => {
  return (
    <ThemeContextProvider>
      <MainLayout></MainLayout>
    </ThemeContextProvider>
  )
}

export default App