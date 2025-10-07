import { BookOpen, FileText, Clock, Users } from "lucide-react";

export default function AjouterModulePage() {
  const formateurs = [
    "Awa Diarra",
    "Ibrahim Koné",
    "Moussa Traoré",
    "Fatoumata Koné",
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800">Nouveau module</h1>
      <p className="text-gray-500">Créer un nouveau module pédagogique</p>

      {/* Formulaire */}
      <div className="bg-white rounded-xl shadow-sm p-6 space-y-5">
        <form className="space-y-4">
          {/* Nom du module */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nom du module</label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Ex: Développement Frontend"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Description</label>
            <textarea
              placeholder="Décrivez brièvement le module..."
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Durée */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Durée</label>
            <div className="relative">
              <Clock className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Ex: 4 semaines"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Nombre de briefs */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nombre de briefs</label>
            <div className="relative">
              <FileText className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="number"
                placeholder="Ex: 3"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Sélection du formateur responsable */}
          <div>
            <label className="block text-sm text-gray-600 mb-2 flex items-center gap-2">
              <Users size={18} className="text-blue-500" />
              Formateur responsable
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none">
              <option value="">-- Sélectionner un formateur --</option>
              {formateurs.map((f, i) => (
                <option key={i}>{f}</option>
              ))}
            </select>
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
              Créer module
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
