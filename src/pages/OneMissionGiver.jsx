import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { TrendingUp, Users, DollarSign, Globe, ChevronDown, Download, Info, CheckCircle } from 'lucide-react';

// --- Mock Data ---
const monthlyData = [
  { month: 'Jan', received: 4200000, disbursed: 3800000 },
  { month: 'Feb', received: 3800000, disbursed: 3400000 },
  { month: 'Mar', received: 5100000, disbursed: 4600000 },
  { month: 'Apr', received: 4700000, disbursed: 4200000 },
  { month: 'May', received: 6200000, disbursed: 5500000 },
  { month: 'Jun', received: 5800000, disbursed: 5200000 },
  { month: 'Jul', received: 5300000, disbursed: 4800000 },
  { month: 'Aug', received: 6800000, disbursed: 6100000 },
  { month: 'Sep', received: 7200000, disbursed: 6500000 },
  { month: 'Oct', received: 8100000, disbursed: 7300000 },
  { month: 'Nov', received: 9400000, disbursed: 8500000 },
  { month: 'Dec', received: 12500000, disbursed: 11200000 },
];

const allocationData = [
  { name: 'World Missions', value: 35, amount: 26250000, color: '#1a4548' },
  { name: 'Church Planting', value: 25, amount: 18750000, color: '#245a5e' },
  { name: 'Theological Education', value: 15, amount: 11250000, color: '#ffe2c7' },
  { name: 'Social Concerns', value: 12, amount: 9000000, color: '#f5c9a0' },
  { name: 'Youth Ministry', value: 8, amount: 6000000, color: '#c9a227' },
  { name: 'Admin & Operations', value: 5, amount: 3750000, color: '#9ca3af' },
];

const regionData = [
  { region: 'NCR', amount: 14500000, churches: 312 },
  { region: 'Region III', amount: 8200000, churches: 218 },
  { region: 'Region IV-A', amount: 9800000, churches: 287 },
  { region: 'Region VII', amount: 7100000, churches: 195 },
  { region: 'Region XI', amount: 6800000, churches: 183 },
  { region: 'Region X', amount: 5900000, churches: 156 },
  { region: 'Region VI', amount: 4700000, churches: 134 },
  { region: 'Others', amount: 17600000, churches: 815 },
];

const transactions = [
  { date: '2025-03-28', description: 'World Missions Disbursement — Q1', amount: -4250000, type: 'disbursement', category: 'World Missions' },
  { date: '2025-03-25', description: 'Monthly Church Remittances — March', amount: 5100000, type: 'receipt', category: 'Church Contributions' },
  { date: '2025-03-20', description: 'Church Planting Grant — Mindanao', amount: -1800000, type: 'disbursement', category: 'Church Planting' },
  { date: '2025-03-15', description: 'Disaster Relief Fund — Social Concerns', amount: -900000, type: 'disbursement', category: 'Social Concerns' },
  { date: '2025-03-10', description: 'AG Bible College Scholarship Fund', amount: -1100000, type: 'disbursement', category: 'Theological Education' },
  { date: '2025-03-05', description: 'Monthly Church Remittances — March (2nd batch)', amount: 2300000, type: 'receipt', category: 'Church Contributions' },
  { date: '2025-02-28', description: 'Youth Ministry National — Q1 Budget', amount: -620000, type: 'disbursement', category: 'Youth Ministry' },
  { date: '2025-02-25', description: 'Monthly Church Remittances — February', amount: 3800000, type: 'receipt', category: 'Church Contributions' },
];

const formatCurrency = (val) =>
  new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 }).format(val);

const formatMillions = (val) => {
  if (Math.abs(val) >= 1000000) return `₱${(val / 1000000).toFixed(1)}M`;
  if (Math.abs(val) >= 1000) return `₱${(val / 1000).toFixed(0)}K`;
  return `₱${val}`;
};

const TABS = ['Overview', 'Allocation', 'By Region', 'Transactions'];

export default function OneMissionGiver() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [year, setYear] = useState('2025');

  const totalReceived = monthlyData.reduce((s, d) => s + d.received, 0);
  const totalDisbursed = monthlyData.reduce((s, d) => s + d.disbursed, 0);
  const balance = totalReceived - totalDisbursed;
  const totalGivers = 7243;

  return (
    <main className="pt-16 lg:pt-20 bg-gray-50 min-h-screen">
      {/* Hero Banner */}
      <section className="bg-[#1a4548] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#ffe2c7]/20 border border-[#ffe2c7]/30 rounded-full px-4 py-1.5 mb-5">
              <CheckCircle size={14} className="text-[#ffe2c7]" />
              <span className="text-[#ffe2c7] text-sm font-medium">Financial Transparency Initiative</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              One Mission Giver Dashboard
            </h1>
            <p className="text-white/70 text-lg leading-relaxed max-w-2xl">
              Complete financial transparency for every peso given to the PGCAG One Mission Giver initiative.
              Track contributions, disbursements, and impact in real time.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex bg-white border border-gray-200 rounded-xl p-1 gap-1">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-[#1a4548] text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-8 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#1a4548]"
              >
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
            <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Download size={14} /> Export
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            {
              icon: DollarSign,
              label: 'Total Received',
              value: formatMillions(totalReceived),
              sub: `${year} YTD`,
              color: 'bg-emerald-50',
              iconColor: 'text-emerald-600',
              border: 'border-emerald-200',
            },
            {
              icon: TrendingUp,
              label: 'Total Disbursed',
              value: formatMillions(totalDisbursed),
              sub: `${year} YTD`,
              color: 'bg-blue-50',
              iconColor: 'text-blue-600',
              border: 'border-blue-200',
            },
            {
              icon: Globe,
              label: 'Current Balance',
              value: formatMillions(balance),
              sub: 'In fund',
              color: 'bg-[#1a4548]/5',
              iconColor: 'text-[#1a4548]',
              border: 'border-[#1a4548]/20',
            },
            {
              icon: Users,
              label: 'Contributing Churches',
              value: totalGivers.toLocaleString(),
              sub: 'Active givers',
              color: 'bg-amber-50',
              iconColor: 'text-amber-600',
              border: 'border-amber-200',
            },
          ].map((kpi) => (
            <div key={kpi.label} className={`${kpi.color} border ${kpi.border} rounded-2xl p-5`}>
              <div className={`inline-flex p-2.5 rounded-xl bg-white shadow-sm mb-3`}>
                <kpi.icon size={18} className={kpi.iconColor} />
              </div>
              <p className="text-gray-500 text-xs font-medium mb-0.5">{kpi.label}</p>
              <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
              <p className="text-gray-400 text-xs mt-0.5">{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'Overview' && (
          <div className="space-y-6">
            {/* Area Chart */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-gray-900">Monthly Cash Flow</h3>
                  <p className="text-gray-400 text-sm">Contributions received vs. disbursements made</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#1a4548] inline-block" /> Received</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#ffe2c7] inline-block" /> Disbursed</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1a4548" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#1a4548" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="colorDisbursed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f5c9a0" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#f5c9a0" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={formatMillions} tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    formatter={(val, name) => [formatCurrency(val), name === 'received' ? 'Received' : 'Disbursed']}
                    contentStyle={{ borderRadius: '10px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="received" stroke="#1a4548" strokeWidth={2} fill="url(#colorReceived)" />
                  <Area type="monotone" dataKey="disbursed" stroke="#f5c9a0" strokeWidth={2} fill="url(#colorDisbursed)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Quick allocation summary */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-5">Fund Allocation Summary</h3>
              <div className="space-y-3">
                {allocationData.map((item) => (
                  <div key={item.name}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-gray-700 font-medium">{item.name}</span>
                      <span className="text-sm font-bold text-gray-900">{item.value}% — {formatMillions(item.amount)}</span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${item.value}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Allocation' && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-1">Fund Allocation by Ministry</h3>
              <p className="text-gray-400 text-sm mb-4">How every peso is used</p>
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    innerRadius={60}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, value }) => `${value}%`}
                    labelLine={false}
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="white" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val, name, props) => [
                      `${val}% — ${formatCurrency(props.payload.amount)}`,
                      props.payload.name,
                    ]}
                    contentStyle={{ borderRadius: '10px', border: '1px solid #e5e7eb' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Allocation Detail Table */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-5">Detailed Breakdown</h3>
              <div className="space-y-3">
                {allocationData.map((item) => (
                  <div key={item.name} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                      <div className="h-1.5 bg-gray-100 rounded-full mt-1.5">
                        <div className="h-full rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900 text-sm">{formatMillions(item.amount)}</p>
                      <p className="text-gray-400 text-xs">{item.value}%</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-gray-100 flex justify-between items-center">
                <span className="font-semibold text-gray-700">Total Disbursed</span>
                <span className="font-bold text-[#1a4548] text-lg">{formatMillions(totalDisbursed)}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'By Region' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-1">Contributions by Region</h3>
              <p className="text-gray-400 text-sm mb-6">Total remittances from each region</p>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={regionData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis dataKey="region" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={formatMillions} tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    formatter={(val) => [formatCurrency(val), 'Contributed']}
                    contentStyle={{ borderRadius: '10px', border: '1px solid #e5e7eb' }}
                  />
                  <Bar dataKey="amount" fill="#1a4548" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">Regional Giving Report</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-6 py-3 text-gray-500 font-semibold text-xs uppercase tracking-wider">Region</th>
                      <th className="text-right px-6 py-3 text-gray-500 font-semibold text-xs uppercase tracking-wider">Contributing Churches</th>
                      <th className="text-right px-6 py-3 text-gray-500 font-semibold text-xs uppercase tracking-wider">Total Contributed</th>
                      <th className="text-right px-6 py-3 text-gray-500 font-semibold text-xs uppercase tracking-wider">Avg per Church</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {regionData.map((row) => (
                      <tr key={row.region} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">{row.region}</td>
                        <td className="px-6 py-4 text-right text-gray-600">{row.churches.toLocaleString()}</td>
                        <td className="px-6 py-4 text-right font-bold text-[#1a4548]">{formatCurrency(row.amount)}</td>
                        <td className="px-6 py-4 text-right text-gray-500">{formatCurrency(Math.round(row.amount / row.churches))}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-[#1a4548]/5 border-t-2 border-[#1a4548]/20">
                    <tr>
                      <td className="px-6 py-4 font-bold text-gray-900">Total</td>
                      <td className="px-6 py-4 text-right font-bold text-gray-900">{regionData.reduce((s, r) => s + r.churches, 0).toLocaleString()}</td>
                      <td className="px-6 py-4 text-right font-bold text-[#1a4548]">{formatCurrency(regionData.reduce((s, r) => s + r.amount, 0))}</td>
                      <td className="px-6 py-4 text-right" />
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Transactions' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900">Transaction Ledger</h3>
                <p className="text-gray-400 text-sm">All fund movements — auditable and transparent</p>
              </div>
              <div className="flex items-center gap-1 text-gray-400 text-xs">
                <Info size={12} />
                <span>Figures in PHP</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-6 py-3 text-gray-500 font-semibold text-xs uppercase tracking-wider">Date</th>
                    <th className="text-left px-6 py-3 text-gray-500 font-semibold text-xs uppercase tracking-wider">Description</th>
                    <th className="text-left px-6 py-3 text-gray-500 font-semibold text-xs uppercase tracking-wider">Category</th>
                    <th className="text-right px-6 py-3 text-gray-500 font-semibold text-xs uppercase tracking-wider">Amount</th>
                    <th className="text-center px-6 py-3 text-gray-500 font-semibold text-xs uppercase tracking-wider">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {transactions.map((tx, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-gray-500 text-xs font-mono whitespace-nowrap">{tx.date}</td>
                      <td className="px-6 py-4 font-medium text-gray-900 max-w-xs">{tx.description}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex text-xs font-medium bg-[#ffe2c7] text-[#1a4548] px-2.5 py-1 rounded-full">
                          {tx.category}
                        </span>
                      </td>
                      <td className={`px-6 py-4 text-right font-bold tabular-nums ${tx.amount > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                        {tx.amount > 0 ? '+' : ''}{formatCurrency(tx.amount)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex text-xs font-semibold px-2.5 py-1 rounded-full ${
                          tx.type === 'receipt'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-red-50 text-red-700'
                        }`}>
                          {tx.type === 'receipt' ? 'Receipt' : 'Disbursement'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-6 border-t border-gray-100 text-center">
              <button className="text-[#1a4548] font-semibold text-sm hover:underline">
                Load more transactions
              </button>
            </div>
          </div>
        )}

        {/* Transparency Note */}
        <div className="mt-8 bg-[#1a4548]/5 border border-[#1a4548]/20 rounded-2xl p-6 flex gap-4">
          <Info size={20} className="text-[#1a4548] flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-[#1a4548] mb-1">About This Dashboard</p>
            <p className="text-gray-600 text-sm leading-relaxed">
              The One Mission Giver financial dashboard is published in commitment to full transparency and stewardship accountability.
              All figures are audited by an independent CPA firm and reviewed by the PGCAG Finance Committee quarterly.
              Financial reports are available for download by registered member churches.
            </p>
          </div>
        </div>

        {/* Give CTA */}
        <div id="give" className="mt-8 bg-[#1a4548] rounded-2xl p-8 lg:p-10 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">Become a One Mission Giver</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Partner with PGCAG in reaching every Filipino for Christ. Your church's participation in this initiative fuels Spirit-empowered ministry across the nation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-[#ffe2c7] text-[#1a4548] font-bold px-8 py-3.5 rounded-full hover:bg-white transition-colors">
              Give Online
            </button>
            <button className="border border-white/30 text-white font-semibold px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors">
              Download Giving Form
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
