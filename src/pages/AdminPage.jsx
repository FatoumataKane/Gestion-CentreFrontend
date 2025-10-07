import { useState } from "react";
import { Plus, User, Mail, Shield, Eye, Pencil, Trash2 } from "lucide-react";

export default function AdminPage() {
  const [showModal, setShowModal] = useState(false);

  const users = [
    { id: 1, name: "Ibrahim Koné", email: "ibrahim@example.com", role: "Admin", status: "Actif" },
    { id: 2, name: "Awa Diarra", email: "awa@example.com", role: "Formateur", status: "Actif" },
    { id: 3, name: "Moussa Traoré", email: "moussa@example.com", role: "Apprenant", status: "Inactif" },
  ];

  return (
    <div className="space-y-6">
      {/* === Header === */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-bold text-gray-800">Administration</h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:opacity-90 transition text-sm shadow"
        >
          <Plus size={16} />
          Nouvel utilisateur
        </button>
      </div>
      <p className="text-gray-500">Gestion des utilisateurs, rôles et accès</p>

      {/* === Tableau des utilisateurs === */}
      <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-200">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Nom</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Email</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Rôle</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600">Statut</th>
              <th className="px-4 py-3 text-right font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t hover:bg-gray-50 transition">
                <td className="px-4 py-3 font-medium text-gray-800 flex items-center gap-2">
                  <User size={16} className="text-blue-500" />
                  {u.name}
                </td>
                <td className="px-4 py-3 text-gray-600 flex items-center gap-2">
                  <Mail size={16} className="text-gray-400" />
                  {u.email}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      u.role === "Admin"
                        ? "bg-purple-100 text-purple-600"
                        : u.role === "Formateur"
                        ? "bg-green-100 text-green-600"
                        : u.role === "Responsable pédagogique"
                        ? "bg-orange-100 text-orange-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    <Shield size={12} className="inline mr-1" />
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      u.status === "Actif"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right flex justify-end gap-2">
                  <button className="flex items-center gap-1 px-2 py-1 text-blue-600 hover:bg-blue-50 rounded-md text-sm transition">
                    <Eye size={16} /> Voir
                  </button>
                  <button className="flex items-center gap-1 px-2 py-1 text-yellow-600 hover:bg-yellow-50 rounded-md text-sm transition">
                    <Pencil size={16} /> Éditer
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

      {/* === Modal Création utilisateur === */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Créer un nouvel utilisateur</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Nom complet</label>
                <input
                  type="text"
                  placeholder="Nom prénom"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="exemple@mail.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Mot de passe par défaut</label>
                <input
                  type="password"
                  placeholder="Mot de passe initial"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  ⚠️ L’utilisateur devra changer ce mot de passe après sa première connexion.
                </p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Rôle</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none">
                  <option>Admin</option>
                  <option>Responsable pédagogique</option>
                  <option>Formateur</option>
                  <option>Apprenant</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Statut</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none">
                  <option>Actif</option>
                  <option>Inactif</option>
                </select>
              </div>

              {/* Boutons */}
              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow"
                >
                  Créer utilisateur
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
