import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import LoginPage1 from "./pages/LoginPage1";
import LoginPage2 from "./pages/LoginPage2";
import Reportes from "./pages/reportes/ReportesPage";
import MainLayout from "./layouts/MainLayout";
import NotFound from "./components/NotFound";
import ReporteWizard from "./components/reportes/ReporteWizard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route
        path="/reportes"
        element={
          <MainLayout>
            <Reportes />
          </MainLayout>
        }
      />

      <Route
        path="/reportes/nuevo" 
        element={
          <MainLayout>
            <ReporteWizard />
          </MainLayout>
        }
      />

      <Route
        path="/reportes/editar/:id"
        element={
          <MainLayout>
            <ReporteWizard />
          </MainLayout>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
export default App;