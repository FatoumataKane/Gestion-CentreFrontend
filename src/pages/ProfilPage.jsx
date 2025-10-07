import { User, Mail, Shield, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function ProfilPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Mon Profil</h1>
        <p className="text-gray-500">Gérez vos informations personnelles et la sécurité de votre compte</p>
      </div>

      {/* Carte utilisateur */}
      <div className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-6">
        <img
          src="https://i.pravatar.cc/100"
          alt="User"
          className="h-20 w-20 rounded-full border-4 border-blue-100"
        />
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Awa Diarra</h2>
          <p className="text-gray-500">Formateur</p>
          <p className="text-sm text-gray-400">awa@example.com</p>
        </div>
      </div>

      {/* Infos personnelles */}
      <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-700 mb-2">Informations personnelles</h2>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nom complet</label>
            <input
              type="text"
              defaultValue="Awa Diarra"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Email</label>
            <input
              type="email"
              defaultValue="awa@example.com"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
              disabled
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Rôle</label>
            <input
              type="text"
              defaultValue="Formateur"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
              disabled
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Statut</label>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-600">
              Actif
            </span>
          </div>
          <div className="md:col-span-2 flex justify-end">
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow text-sm">
              Mettre à jour
            </button>
          </div>
        </form>
      </div>

      {/* Changer mot de passe */}
      <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-700 mb-2">Sécurité</h2>
        <form className="space-y-4">
          {/* Mot de passe actuel */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Mot de passe actuel</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Nouveau mot de passe */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nouveau mot de passe</label>
            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
              >
                {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Confirmer */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Confirmer le nouveau mot de passe</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow text-sm">
              Mettre à jour le mot de passe
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
