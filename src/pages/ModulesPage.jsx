import { Plus, Upload, BookOpen, Clock, FileText, Eye, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function ModulesPage() {
  const modules = [
    {
      id: 1,
      title: "Introduction à React",
      description: "Découvrir les bases de React et créer sa première application.",
      duration: "3 semaines",
      briefs: 4,
    },
    {
      id: 2,
      title: "Développement Backend avec Node.js",
      description: "Apprendre à créer des APIs REST performantes avec Express.",
      duration: "4 semaines",
      briefs: 5,
    },
    {
      id: 3,
      title: "Bases de données et SQL",
      description: "Concevoir et interroger efficacement des bases relationnelles.",
      duration: "2 semaines",
      briefs: 3,
    },
  ];

  return (
    <div className="space-y-6">
      {/* === Header === */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-bold text-gray-800">Modules</h1>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 transition text-sm">
            <Upload size={16} className="text-gray-500" />
            Importer
          </button>
        <Link
  to="/modules/ajouter"
  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:opacity-90 transition text-sm shadow"
>
  <Plus size={16} />
  Nouveau module
</Link>
        </div>
      </div>

      {/* === Liste de modules en cartes === */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {modules.map((m) => (
          <div
            key={m.id}
            className="bg-white p-6 rounded-xl shadow hover:shadow-md transition flex flex-col"
          >
            {/* Titre & icône */}
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
                <BookOpen size={22} />
              </div>
              <h2 className="font-semibold text-lg text-gray-800">{m.title}</h2>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 flex-1">{m.description}</p>

            {/* Infos */}
            <div className="mt-4 space-y-1 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-gray-400" />
                Durée : {m.duration}
              </div>
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-gray-400" />
                Briefs : {m.briefs}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-5 flex gap-2 justify-end">
              <button className="flex items-center gap-1 px-2 py-1 text-blue-600 hover:bg-blue-50 rounded-md text-sm transition">
                <Eye size={16} /> Voir
              </button>
              <button className="flex items-center gap-1 px-2 py-1 text-yellow-600 hover:bg-yellow-50 rounded-md text-sm transition">
                <Pencil size={16} /> Éditer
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
