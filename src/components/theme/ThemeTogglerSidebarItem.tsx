import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import SidebarItem from "../navigation/SidebarItem";

const ThemeTogglerSidebarItem = () => {
  const { theme, themeToggle } = useContext(ThemeContext);
  const sidebarItem =
    theme === "light" ? (
      <SidebarItem
        iconName="moon-stars"
        text="Dark Mode"
        onClick={themeToggle}
      ></SidebarItem>
    ) : (
      <SidebarItem
        iconName="sun"
        text="Light Mode"
        onClick={themeToggle}
      ></SidebarItem>
    );

  return <>{sidebarItem}</>;
};

export default ThemeTogglerSidebarItem;
