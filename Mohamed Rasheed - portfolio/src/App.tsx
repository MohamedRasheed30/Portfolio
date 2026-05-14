import { ConfigProvider, theme } from "antd";
import { useTheme } from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import CursorFollower from "./components/CursorFollower";
import Home from "./pages/Home";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

export default function App() {
  const { theme: themeMode, toggleTheme } = useTheme();

  const isDark = themeMode === "dark";

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: isDark ? "#00d4ff" : "#0077cc",
          colorBgContainer: isDark ? "#111827" : "#ffffff",
          colorBgElevated: isDark ? "#162032" : "#f5faff",
          colorBorder: isDark ? "rgba(0,212,255,0.12)" : "rgba(0,100,180,0.12)",
          colorText: isDark ? "#e8f4fd" : "#0a1628",
          colorTextSecondary: isDark ? "#8ba4be" : "#3a5a7a",
          borderRadius: 12,
          fontFamily: "'Syne', sans-serif",
        },
      }}
    >
      <CursorFollower />
      <Navbar theme={themeMode} toggleTheme={toggleTheme} />
      <main>
        <Home />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </ConfigProvider>
  );
}
