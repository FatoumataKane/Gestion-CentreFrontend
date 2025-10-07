import {
  Users,
  Layers,
  CheckCircle2,
  AlertTriangle,
  CalendarDays,
  MessageSquare,
  FileText,
} from "lucide-react";

export default function DashboardPage() {
  const stats = [
    {
      label: "Apprenants actifs",
      value: 120,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Cohortes en cours",
      value: 5,
      icon: Layers,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Taux de complétion",
      value: "85%",
      icon: CheckCircle2,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Travaux en retard",
      value: 8,
      icon: AlertTriangle,
      color: "bg-red-100 text-red-600",
    },
  ];

  const activities = [
    { text: "3 nouveaux messages reçus", icon: MessageSquare, color: "text-blue-500" },
    { text: "Nouveau brief : Projet React SaaS", icon: FileText, color: "text-green-500" },
    { text: "12 apprenants ont complété un module", icon: CheckCircle2, color: "text-purple-500" },
  ];

  const works = [
    { title: "Projet UI/UX – Promo Avril", status: "En attente" },
    { title: "Data Cleaning – Cohorte Juin", status: "En retard" },
    { title: "Landing Page – Promo Octobre", status: "À corriger" },
  ];

  return (
    <div className="space-y-8">
      {/* === Header === */}
      <div>
        {/* <h1 className="text-2xl font-bold text-gray-800">Tableau de bord</h1> */}
        <p className="text-gray-500">Vue d’ensemble de vos activités </p>
      </div>

      {/* === Stats cards === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition"
          >
            <div className={`p-3 rounded-lg ${color}`}>
              <Icon size={24} />
            </div>
            <div>
              <div className="text-sm text-gray-500">{label}</div>
              <div className="text-2xl font-bold text-gray-800">{value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* === Échéances & Activités === */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Calendrier des échéances */}
        <div className="p-6 bg-white rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <CalendarDays size={20} className="text-blue-500" />
            Prochaines échéances
          </h2>
          <div className="grid grid-cols-7 gap-2 text-center text-sm">
            {["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"].map((d) => (
              <div key={d} className="font-medium text-gray-500">{d}</div>
            ))}
            {Array.from({ length: 30 }, (_, i) => (
              <div
                key={i}
                className={`h-10 flex items-center justify-center rounded-lg cursor-pointer transition
                  ${[5,12,18].includes(i+1)
                    ? "bg-blue-100 text-blue-600 font-semibold hover:bg-blue-200"
                    : "hover:bg-gray-100 text-gray-700"
                  }`}
              >
                {i+1}
              </div>
            ))}
          </div>
        </div>

        {/* Activités récentes */}
        <div className="p-6 bg-white rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Activités récentes</h2>
          <ul className="space-y-3 text-sm">
            {activities.map(({ text, icon: Icon, color }, i) => (
              <li key={i} className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 transition">
                <Icon size={18} className={color} />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* === Travaux à corriger === */}
      <div className="p-6 bg-white rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Travaux à corriger</h2>
        <ul className="divide-y divide-gray-100 text-sm">
          {works.map((w, i) => (
            <li key={i} className="py-3 flex justify-between items-center">
              <span>{w.title}</span>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  w.status === "En retard"
                    ? "bg-red-100 text-red-600"
                    : w.status === "En attente"
                    ? "bg-yellow-100 text-yellow-600"
                    : "bg-blue-100 text-blue-600"
                }`}
              >
                {w.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
