import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

export default function StatistiquesPage() {
  const completionData = [
    { mois: "Jan", taux: 60 },
    { mois: "Fév", taux: 70 },
    { mois: "Mar", taux: 75 },
    { mois: "Avr", taux: 82 },
    { mois: "Mai", taux: 85 },
  ];

  const cohortesData = [
    { cohorte: "Avril 2025", apprenants: 30 },
    { cohorte: "Juin 2025", apprenants: 25 },
    { cohorte: "Octobre 2025", apprenants: 20 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-800">Statistiques</h1>
      <p className="text-gray-500">Aperçu simple des performances</p>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Courbe taux de complétion */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-base font-semibold text-gray-700 mb-4">
            Taux de complétion
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={completionData}>
              <CartesianGrid stroke="#f3f4f6" />
              <XAxis dataKey="mois" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="taux"
                stroke="#3B82F6"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Barres apprenants par cohorte */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-base font-semibold text-gray-700 mb-4">
            Apprenants par cohorte
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={cohortesData}>
              <CartesianGrid stroke="#f3f4f6" />
              <XAxis dataKey="cohorte" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Bar dataKey="apprenants" fill="#10B981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
