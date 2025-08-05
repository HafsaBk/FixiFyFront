import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/public/HomePage";
import { LivreurLayout } from "./pages/public/livreur/LivreurLayout";
import "./globals.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/livreur/*" element={<LivreurLayout />} />
    </Routes>
  );
}
export default App;
