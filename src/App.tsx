import ThemeContextProvider from "./context/ThemeContext";
import MainLayout from "./layout/MainLayout";

const App = () => {
  return (
    <ThemeContextProvider>
      <MainLayout></MainLayout>
    </ThemeContextProvider>
  )
}

export default App