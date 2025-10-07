import { Plus, Upload, FileText, Video, BookOpen, Download, Eye, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
export default function RessourcesPage() {
  const resources = [
    {
      id: 1,
      title: "Introduction à React",
      type: "PDF",
      date: "12/04/2025",
    },
    {
      id: 2,
      title: "Tutoriel Node.js",
      type: "Vidéo",
      date: "10/04/2025",
    },
    {
      id: 3,
      title: "Guide SQL avancé",
      type: "Guide",
      date: "05/04/2025",
    },
  ];

  return (
    <div className="space-y-6">
      {/* === Header === */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-bold text-gray-800">Ressources pédagogiques</h1>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 transition text-sm">
            <Upload size={16} className="text-gray-500" />
            Importer
          </button>
          <Link
  to="/ressources/ajouter"
  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:opacity-90 transition text-sm shadow"
>
  <Plus size={16} />
  Nouvelle ressource
</Link>
        </div>
      </div>

      {/* === Filtres === */}
      <div className="flex flex-wrap gap-3">
        {["Toutes", "PDF", "Vidéo", "Guide"].map((f) => (
          <button
            key={f}
            className="px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-blue-50 text-sm text-gray-700 hover:text-blue-600 transition"
          >
            {f}
          </button>
        ))}
      </div>

      {/* === Liste de ressources === */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {resources.map((r) => (
          <div
            key={r.id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-md transition flex flex-col"
          >
            {/* Icône selon type */}
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`p-3 rounded-lg ${
                  r.type === "PDF"
                    ? "bg-red-100 text-red-600"
                    : r.type === "Vidéo"
                    ? "bg-purple-100 text-purple-600"
                    : "bg-green-100 text-green-600"
                }`}
              >
                {r.type === "PDF" ? (
                  <FileText size={22} />
                ) : r.type === "Vidéo" ? (
                  <Video size={22} />
                ) : (
                  <BookOpen size={22} />
                )}
              </div>
              <h2 className="font-semibold text-lg text-gray-800">{r.title}</h2>
            </div>

            {/* Infos */}
            <p className="text-sm text-gray-500 mb-4">Ajoutée le {r.date}</p>

            {/* Actions */}
            <div className="mt-auto flex gap-2 justify-end">
              <button className="flex items-center gap-1 px-2 py-1 text-blue-600 hover:bg-blue-50 rounded-md text-sm transition">
                <Eye size={16} /> Voir
              </button>
              <button className="flex items-center gap-1 px-2 py-1 text-gray-600 hover:bg-gray-50 rounded-md text-sm transition">
                <Download size={16} /> Télécharger
              </button>
              <button className="flex items-center gap-1 px-2 py-1 text-red-600 bg-red-50 hover:bg-red-100 rounded-md text-sm transition">
                <Trash2 size={16} /> Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
