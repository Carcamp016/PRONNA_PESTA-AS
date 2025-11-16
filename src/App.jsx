import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import LoginPage1 from "./pages/LoginPage1";
import LoginPage2 from "./pages/LoginPage2";
import Reportes from "./pages/Reportes";



function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/reportes" element={<Reportes />} />
    </Routes>
  );
}

export default App;
