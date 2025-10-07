export default function Footer() {
  return (
    <footer className="h-16 bg-white border-t border-gray-200 px-6 flex items-center justify-between text-sm text-gray-500">
      {/* Logo + Nom */}
      <div className="flex items-center gap-2">
        <img
          src="/awd-logo.webp"
          alt="African Wealths Development"
          className="h-6 w-auto"
        />
        <span className="font-medium text-gray-700">
          African Wealths Development
        </span>
      </div>

      {/* Liens rapides */}
      <div className="hidden md:flex gap-6">
        <a href="/" className="hover:text-blue-600 transition-colors">
          Dashboard
        </a>
        {/* <a href="/cohortes" className="hover:text-blue-600 transition-colors">
          Cohortes
        </a> */}
        <a href="/contact" className="hover:text-blue-600 transition-colors">
          Contact
        </a>
      </div>

      {/* Copyright */}
      <div className="text-xs text-gray-400">
        © {new Date().getFullYear()} AWD — Tous droits réservés.
      </div>
    </footer>
  );
}
