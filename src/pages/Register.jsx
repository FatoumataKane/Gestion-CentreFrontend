import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src="/awd-logo.webp" alt="AWD" className="h-12 w-auto" />
        </div>

        {/* Titre */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Créez un compte
        </h2>

        {/* Formulaire */}
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Nom complet
            </label>
            <input
              type="text"
              placeholder="Votre nom"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="vous@example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg text-white font-medium shadow-md bg-gradient-to-r from-blue-400 via-orange-400 to-blue-600 hover:opacity-90 transition"
          >
            S'inscrire
          </button>
        </form>

        {/* Lien connexion */}
        <p className="mt-6 text-center text-sm text-gray-500">
          Déjà inscrit ?{" "}
          <Link to="/login" className="text-blue-600 font-medium hover:underline">
            Connectez-vous
          </Link>
        </p>
      </div>
    </div>
  );
}
