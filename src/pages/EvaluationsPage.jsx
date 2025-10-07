import { User, FileText, CheckCircle2, XCircle, Eye, Edit3 } from "lucide-react";

export default function EvaluationsPage() {
  const evaluations = [
    {
      id: 1,
      student: "Awa Diarra",
      module: "React – Projet final",
      score: "92%",
      competence: "Validée",
    },
    {
      id: 2,
      student: "Ibrahim Traoré",
      module: "Backend Node.js",
      score: "68%",
      competence: "À revoir",
    },
    {
      id: 3,
      student: "Fatoumata Koné",
      module: "Base de données SQL",
      score: "78%",
      competence: "Partiellement validée",
    },
  ];

  return (
    <div className="space-y-6">
      {/* === Header === */}
      <h1 className="text-2xl font-bold text-gray-800">Évaluations & Compétences</h1>
      <p className="text-gray-500">Suivi des évaluations des apprenants</p>

      {/* === Tableau des évaluations === */}
      <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-200">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Apprenant</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Module / Brief</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Score</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Compétence</th>
              <th className="px-4 py-3 text-right font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {evaluations.map((e) => (
              <tr key={e.id} className="border-t hover:bg-gray-50 transition">
                <td className="px-4 py-3 font-medium text-gray-800 flex items-center gap-2">
                  <User size={16} className="text-blue-500" />
                  {e.student}
                </td>
                <td className="px-4 py-3 text-gray-600 flex items-center gap-2">
                  <FileText size={16} className="text-gray-400" />
                  {e.module}
                </td>
                <td className="px-4 py-3 font-semibold text-gray-800">{e.score}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit
                      ${
                        e.competence === "Validée"
                          ? "bg-green-100 text-green-600"
                          : e.competence === "À revoir"
                          ? "bg-red-100 text-red-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                  >
                    {e.competence === "Validée" ? (
                      <CheckCircle2 size={14} />
                    ) : e.competence === "À revoir" ? (
                      <XCircle size={14} />
                    ) : (
                      <CheckCircle2 size={14} className="text-yellow-600" />
                    )}
                    {e.competence}
                  </span>
                </td>
                <td className="px-4 py-3 text-right flex justify-end gap-2">
                  <button className="flex items-center gap-1 px-2 py-1 text-blue-600 hover:bg-blue-50 rounded-md text-sm transition">
                    <Eye size={16} /> Détails
                  </button>
                  <button className="flex items-center gap-1 px-2 py-1 text-yellow-600 hover:bg-yellow-50 rounded-md text-sm transition">
                    <Edit3 size={16} /> Corriger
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
