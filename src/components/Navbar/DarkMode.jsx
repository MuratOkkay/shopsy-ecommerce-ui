import React, { useEffect, useState } from "react";
import Light from "../../assets/img/light.png";
import Dark from "../../assets/img/dark.png";

const DarkMode = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("darkMode");
    } else {
      document.documentElement.classList.remove("darkMode");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="flex justify-end p-4">
      <img
        onClick={toggleTheme}
        src={Light}
        alt="Switch to dark mode"
        className={`btn w-8 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 ${
          theme === "light" ? "block" : "hidden"
        }`}
      />
      <img
        onClick={toggleTheme}
        src={Dark}
        alt="Switch to light mode"
        className={`btn w-8 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 ${
          theme === "dark" ? "block" : "hidden"
        }`}
      />
    </div>
  );
};

export default DarkMode;
