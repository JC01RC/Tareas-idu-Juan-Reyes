import { useState } from "react";
import Sidebar from "../../components/shared/Sidebar";

const mockClients = [
  { id: 1, name: "Jenna Sullivan", email: "user@mail.com", status: "Active", balance: 1120 },
  { id: 2, name: "Jenna Sullivan", email: "user@mail.com", status: "Active", balance: 950 },
  { id: 3, name: "Jenna Sullivan", email: "user@mail.com", status: "Pending", balance: 500 },
  { id: 4, name: "Jenna Sullivan", email: "user@mail.com", status: "Pending", balance: 720 },
  { id: 5, name: "Jenna Sullivan", email: "user@mail.com", status: "Pending", balance: 480 },
];

const mockTransactions = [
  { date: "12/12/2023", type: "Deposit", recipient: "Jenna Sullivan", email: "user@mail.com**", amount: 1120, status: "Completed" },
  { date: "12/12/2023", type: "Withdrawal", recipient: "Jenna Sullivan", email: "user@mail.com**", amount: 350, status: "Completed" },
  { date: "12/12/2023", type: "Deposit", recipient: "Client Account", email: "customer@wallet.com**", amount: 2100, status: "Completed" },
  { date: "12/12/2023", type: "Transfer", recipient: "External Account", email: "bank@other.com**", amount: 500, status: "Pending" },
  { date: "12/12/2023", type: "Withdrawal", recipient: "Internal Transfer", email: "admin@wallet.com**", amount: 150, status: "Pending" },
];

function Avatar({ name }) {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  return (
    <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 text-sm font-semibold flex-shrink-0">
      {initials}
    </div>
  );
}

function StatusBadge({ status }) {
  if (status === "Active") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 border border-green-200 rounded-full px-2 py-0.5 whitespace-nowrap">
        Active
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-2 py-0.5 whitespace-nowrap">
      Pending
    </span>
  );
}

function TxStatus({ status }) {
  return status === "Completed" ? (
    <span className="text-green-600 text-sm font-medium">Com</span>
  ) : (
    <span className="text-amber-500 text-sm font-medium">Pend</span>
  );
}

export default function Dashboard() {
  const [page, setPage] = useState(1);
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 min-h-screen bg-gray-50 flex flex-col">
        <nav className="bg-white border-b border-gray-200 px-4 lg:px-8 py-3 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-200 flex items-center justify-center text-amber-800 text-xs font-bold">
              DC
            </div>
            <span className="text-sm font-semibold text-gray-800">Dominique Ch.</span>
          </div>
        </nav>
        <main className="flex-1 p-4 lg:p-8 w-full max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <p className="text-sm text-gray-500 mb-3">Clientes registrados</p>
              <p className="text-4xl font-bold text-gray-900">27</p>
            </div>
            <div className="flex-1 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <p className="text-sm text-gray-500 mb-3">Saldo total de Clientes</p>
              <p className="text-4xl font-bold text-gray-900">L. 8,760</p>
            </div>
            <div className="flex-1 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <p className="text-sm text-gray-500 mb-3">Volumen de Transacciones (24h)</p>
              <p className="text-4xl font-bold text-gray-900">L. 3,290</p>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <h2 className="text-base font-semibold text-gray-800 mb-4">Estado de Cuentas de Clientes</h2>
              <div className="flex flex-col gap-3">
                {mockClients.map((client) => (
                  <div key={client.id} className="flex items-center gap-3">
                    <Avatar name={client.name} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{client.name}</p>
                      <p className="text-xs text-gray-400">{client.email}</p>
                    </div>
                    <StatusBadge status={client.status} />
                    <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">
                      L. {client.balance.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100">
                <button className="text-sm text-amber-600 font-medium">Todos los clientes →</button>
              </div>
            </div>
            <div className="flex-1 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm overflow-hidden">
              <h2 className="text-base font-semibold text-gray-800 mb-4">Últimas Transacciones de Wallet</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[480px]">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-xs font-medium text-gray-400 pb-2 pr-3">Fecha</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-2 pr-3">Tipo</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-2 pr-3">De/Para</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-2 pr-3">Monto</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-2">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {mockTransactions.map((tx, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="py-2.5 pr-3 text-xs text-gray-500 whitespace-nowrap">{tx.date}</td>
                        <td className="py-2.5 pr-3 text-xs font-medium text-gray-700">{tx.type}</td>
                        <td className="py-2.5 pr-3">
                          <p className="text-xs font-medium text-gray-700">{tx.recipient}</p>
                          <p className="text-xs text-gray-400">{tx.email}</p>
                        </td>
                        <td className="py-2.5 pr-3 text-xs font-medium text-gray-700 whitespace-nowrap">
                          L. {tx.amount.toLocaleString()}
                        </td>
                        <td className="py-2.5">
                          <TxStatus status={tx.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-center gap-1">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${
                      page === n ? "bg-gray-800 text-white" : "text-gray-500 hover:bg-gray-100"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
