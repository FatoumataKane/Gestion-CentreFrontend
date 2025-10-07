import { Calendar, Users, Layers, BookOpen } from "lucide-react";

export default function AjouterCohortePage() {
  const modules = [
    "Introduction à React",
    "Backend Node.js",
    "Base de données SQL",
    "UI/UX Design",
    "Data Science",
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800">Nouvelle cohorte</h1>
      <p className="text-gray-500">Créer une nouvelle cohorte et définir ses informations</p>

      {/* Formulaire */}
      <div className="bg-white rounded-xl shadow-sm p-6 space-y-5">
        <form className="space-y-4">
          {/* Nom */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nom de la cohorte</label>
            <div className="relative">
              <Layers className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Ex: Promo Avril 2025"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Période */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Période</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Avril - Juillet 2025"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Nombre d’apprenants */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nombre d’apprenants</label>
            <div className="relative">
              <Users className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="number"
                placeholder="Ex: 30"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Sélection des modules */}
          <div>
            <label className="block text-sm text-gray-600 mb-2 flex items-center gap-2">
              <BookOpen size={18} className="text-blue-500" />
              Sélectionner les modules
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {modules.map((m, i) => (
                <label
                  key={i}
                  className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input type="checkbox" className="text-blue-600 focus:ring-blue-400" />
                  <span className="text-sm text-gray-700">{m}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Boutons */}
          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow"
            >
              Créer cohorte
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
