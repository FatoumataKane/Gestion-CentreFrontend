import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardPage from "./pages/Dashboard";
import CohortesPage from "./pages/CohortesPage";
import ModulesPage from "./pages/ModulesPage";
import TravauxPage from "./pages/TravauxPage";
import EvaluationsPage from "./pages/EvaluationsPage";
import RessourcesPage from "./pages/RessourcesPage";
import MessagesPage from "./pages/MessagesPage";
import StatistiquesPage from "./pages/StatistiquesPage";
import AdminPage from "./pages/AdminPage";
import ProfilPage from "./pages/ProfilPage";
import AjouterCohortePage from "./pages/AjouterCohortePage";
import AjouterModulePage from "./pages/AjouterModulePage";
import AjouterRessourcePage from "./pages/AjouterRessourcePage";

function Page({ title }) {
  return <h2 className="text-xl font-bold">{title}</h2>;
}

export default function App() {
  return (
    <Routes>
      {/* Pages publiques */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Layout principal */}
      <Route
        path="/*"
        element={
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col">
              <Navbar />
              <main className="flex-1 p-6 bg-gray-50">
                <Routes>
                 <Route path="/" element={<DashboardPage />} />
                 <Route path="/cohortes" element={<CohortesPage />} />
                  <Route path="/modules" element={<ModulesPage />} />
                  <Route path="/travaux" element={<TravauxPage />} />
                 <Route path="/evaluations" element={<EvaluationsPage />} />
                 <Route path="/ressources" element={<RessourcesPage />} />
                 <Route path="/messages" element={<MessagesPage />} />
                 <Route path="/statistiques" element={<StatistiquesPage />} />
                  <Route path="/admin" element={<AdminPage />} />
                  <Route path="/profil" element={<ProfilPage />} />
                  <Route path="/cohortes/ajouter" element={<AjouterCohortePage />} /><Route path="/modules/ajouter" element={<AjouterModulePage />} />

                <Route path="/ressources/ajouter" element={<AjouterRessourcePage />} />


                </Routes>
              </main>
              <Footer />
            </div>
          </div>
        }
      />
    </Routes>
  );
}
