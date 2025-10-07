import { Plus, Upload, Users, Calendar, Layers, Eye, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
export default function CohortesPage() {
  const cohorts = [
    {
      id: 1,
      name: "Promo Avril 2025",
      period: "Avril - Juillet 2025",
      learners: 30,
      modules: 6,
    },
    {
      id: 2,
      name: "Promo Juin 2025",
      period: "Juin - Septembre 2025",
      learners: 25,
      modules: 5,
    },
    {
      id: 3,
      name: "Promo Octobre 2025",
      period: "Octobre - Décembre 2025",
      learners: 20,
      modules: 4,
    },
  ];

  return (
    <div className="space-y-6">
      {/* === Header === */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-bold text-gray-800">Cohortes</h1>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 transition text-sm">
            <Upload size={16} className="text-gray-500" />
            Importer
          </button>
          <Link
  to="/cohortes/ajouter"
  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:opacity-90 transition text-sm shadow"
>
  <Plus size={16} />
  Nouvelle cohorte
</Link>
        </div>
      </div>

      {/* === Barre de recherche === */}
      <div>
        <input
          type="text"
          placeholder=" Rechercher une cohorte..."
          className="w-full sm:w-80 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm"
        />
      </div>

      {/* === Tableau des cohortes === */}
      <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-200">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Nom</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Période</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Apprenants</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Modules</th>
              <th className="px-4 py-3 text-right font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cohorts.map((c) => (
              <tr key={c.id} className="border-t hover:bg-gray-50 transition">
                <td className="px-4 py-3 font-medium text-gray-800 flex items-center gap-2">
                  <Layers size={16} className="text-blue-500" />
                  {c.name}
                </td>
                <td className="px-4 py-3 text-gray-600 flex items-center gap-2">
                  <Calendar size={16} className="text-gray-400" />
                  {c.period}
                </td>
                <td className="px-4 py-3 text-gray-600 flex items-center gap-2">
                  <Users size={16} className="text-gray-400" />
                  {c.learners}
                </td>
                <td className="px-4 py-3 text-gray-600">{c.modules}</td>
                <td className="px-4 py-3 text-right flex justify-end gap-2">
                  <button className="flex items-center gap-1 px-2 py-1 rounded-md text-blue-600 hover:bg-blue-50 transition">
                    <Eye size={16} /> Voir
                  </button>
                  <button className="flex items-center gap-1 px-2 py-1 rounded-md text-red-600 bg-red-50 hover:bg-red-100 transition">
                    <Trash2 size={16} /> Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
