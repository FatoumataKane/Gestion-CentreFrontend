import { BookOpen, FileText, Video, Upload, Link as LinkIcon } from "lucide-react";

export default function AjouterRessourcePage() {
  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800">Nouvelle ressource</h1>
      <p className="text-gray-500">Ajouter une ressource pédagogique (PDF, vidéo, guide, etc.)</p>

      {/* Formulaire */}
      <div className="bg-white rounded-xl shadow-sm p-6 space-y-5">
        <form className="space-y-4">
          {/* Titre */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Titre</label>
            <div className="relative">
              <BookOpen className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Ex: Guide React pour débutants"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Type de ressource</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none">
              <option value="">-- Sélectionner --</option>
              <option>PDF</option>
              <option>Vidéo</option>
              <option>Guide</option>
              <option>Autre</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Description</label>
            <textarea
              rows="3"
              placeholder="Ajoutez une description brève de la ressource..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Upload fichier */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Fichier</label>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 cursor-pointer hover:bg-gray-100 transition text-sm">
                <Upload size={16} className="text-gray-500" />
                <span>Choisir un fichier</span>
                <input type="file" className="hidden" />
              </label>
              <span className="text-xs text-gray-400">PDF, MP4, DOCX...</span>
            </div>
          </div>

          {/* OU lien externe */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Lien externe</label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-2.5 text-gray-400" size={18} />
              <input
                type="url"
                placeholder="Ex: https://youtube.com/... ou lien Google Drive"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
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
              Ajouter ressource
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
