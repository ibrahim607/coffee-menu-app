import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
export default function App() {
  const queryclient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryclient}>
        <BrowserRouter>
          <Routes>
            <Route index element={<Navigate replace to="home" />} />
            <Route path="home" element={<Home />} />
            <Route path="menu" element={<Menu />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </>
  );
}
