import { FileText, User, Clock, Download, CheckCircle2, Trash2, Edit3 } from "lucide-react";

export default function TravauxPage() {
  const works = [
    {
      id: 1,
      title: "Projet UI/UX – Maquette Figma",
      student: "Awa Diarra",
      cohort: "Promo Avril 2025",
      date: "12/04/2025",
      status: "En attente",
    },
    {
      id: 2,
      title: "Data Cleaning – Analyse Excel",
      student: "Ibrahim Traoré",
      cohort: "Promo Juin 2025",
      date: "10/04/2025",
      status: "Corrigé",
    },
    {
      id: 3,
      title: "Landing Page – HTML/CSS",
      student: "Fatoumata Koné",
      cohort: "Promo Octobre 2025",
      date: "08/04/2025",
      status: "En retard",
    },
  ];

  return (
    <div className="space-y-6">
      {/* === Header === */}
      <h1 className="text-2xl font-bold text-gray-800">Travaux & Corrections</h1>
      <p className="text-gray-500">Liste des travaux rendus par les apprenants</p>

      {/* === Tableau des travaux === */}
      <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-200">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Travail</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Apprenant</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Cohorte</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Date</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Statut</th>
              <th className="px-4 py-3 text-right font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {works.map((w) => (
              <tr key={w.id} className="border-t hover:bg-gray-50 transition">
                <td className="px-4 py-3 font-medium text-gray-800 flex items-center gap-2">
                  <FileText size={16} className="text-blue-500" />
                  {w.title}
                </td>
                <td className="px-4 py-3 text-gray-600 flex items-center gap-2">
                  <User size={16} className="text-gray-400" />
                  {w.student}
                </td>
                <td className="px-4 py-3 text-gray-600">{w.cohort}</td>
                <td className="px-4 py-3 text-gray-600 flex items-center gap-2">
                  <Clock size={16} className="text-gray-400" />
                  {w.date}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium
                      ${
                        w.status === "Corrigé"
                          ? "bg-green-100 text-green-600"
                          : w.status === "En retard"
                          ? "bg-red-100 text-red-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                  >
                    {w.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right flex justify-end gap-2">
                  <button className="flex items-center gap-1 px-2 py-1 text-blue-600 hover:bg-blue-50 rounded-md text-sm transition">
                    <Edit3 size={16} /> Corriger
                  </button>
                  <button className="flex items-center gap-1 px-2 py-1 text-gray-600 hover:bg-gray-50 rounded-md text-sm transition">
                    <Download size={16} /> Télécharger
                  </button>
                  <button className="flex items-center gap-1 px-2 py-1 text-red-600 bg-red-50 hover:bg-red-100 rounded-md text-sm transition">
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
