import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Bell, MessageSquare, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header className="h-14 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 px-6 flex items-center justify-between relative">
      {/* Section gauche */}
      <h1 className="text-lg font-semibold text-gray-800">Tableau de Bord</h1>

      {/* Section centre : barre de recherche */}
      <div className="hidden md:flex flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Rechercher..."
            className="w-full rounded-full border border-gray-200 pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
          />
        </div>
      </div>

      {/* Section droite */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative rounded-full p-2 text-gray-500 hover:bg-primary/10 hover:text-primary transition">
          <Bell size={18} />
          <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs px-1 rounded-full">
            2
          </span>
        </button>

        {/* Messages */}
        <button className="relative rounded-full p-2 text-gray-500 hover:bg-primary/10 hover:text-primary transition">
          <MessageSquare size={18} />
          <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-xs px-1 rounded-full">
            4
          </span>
        </button>

        {/* Utilisateur avec dropdown */}
        <div className="relative">
          <div
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setOpenMenu(!openMenu)}
          >
            <img
              src="https://i.pravatar.cc/40"
              alt="User"
              className="h-8 w-8 rounded-full border border-gray-200 transition-transform group-hover:scale-105"
            />
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform ${openMenu ? "rotate-180" : "group-hover:rotate-180"}`}
            />
          </div>

          {/* Menu déroulant */}
          {openMenu && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
              <Link
                to="/profil"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                onClick={() => setOpenMenu(false)}
              >
                Mon profil
              </Link>
              <button
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                onClick={() => {
                  setOpenMenu(false);
                  alert("Déconnexion (à connecter plus tard)");
                }}
              >
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
