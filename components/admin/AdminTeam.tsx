import React, { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Users,
  TrendingUp,
  DollarSign,
  X,
  Search,
} from "lucide-react";
import { Button } from "../Button";
import { FormInput } from "../ui/FormInput";
import { TeamMember } from "../../types";
import { formatRupiah } from "../../utils/helpers";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";

interface AdminTeamProps {
  teamMembers: TeamMember[];
  showAddMember: boolean;
  editingMemberId: string | null;
  newMember: Partial<TeamMember>;
  setNewMember: (m: Partial<TeamMember>) => void;
  isSyncing: boolean;
  onSave: () => void;
  onEdit: (member: TeamMember) => void;
  onDelete: (id: string) => void;
  onCancel: () => void;
  onAdd: () => void;
  getMemberRevenue: (memberId: string) => number;
  getTotalSplitRevenue: () => number;
}

const COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#06b6d4",
  "#f43f5e",
];

export const AdminTeam: React.FC<AdminTeamProps> = ({
  teamMembers,
  showAddMember,
  editingMemberId,
  newMember,
  setNewMember,
  isSyncing,
  onSave,
  onEdit,
  onDelete,
  onCancel,
  onAdd,
  getMemberRevenue,
  getTotalSplitRevenue,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMembers = teamMembers.filter((m) => {
    const q = searchQuery.toLowerCase();
    return m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q);
  });

  const totalSplit = getTotalSplitRevenue();

  // Prepare chart data
  const chartData = teamMembers
    .map((member) => ({
      name: member.name,
      revenue: getMemberRevenue(member.id),
      role: member.role,
    }))
    .filter((item) => item.revenue > 0)
    .sort((a, b) => b.revenue - a.revenue);

  const pieData = chartData.map((item, index) => ({
    name: item.name,
    value: item.revenue,
    color: COLORS[index % COLORS.length],
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#101C40] border border-white/15 rounded-lg p-3 shadow-xl">
          <p className="text-chalk font-medium">{payload[0].payload.name}</p>
          <p className="text-mist text-sm">{payload[0].payload.role}</p>
          <p className="text-lime font-bold mt-1">
            {formatRupiah(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomPieLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos((-midAngle * Math.PI) / 180);
    const y = cy + radius * Math.sin((-midAngle * Math.PI) / 180);

    if (percent < 0.05) return null;

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        className="text-xs font-bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-chalk">Manajemen Tim</h2>
          <p className="text-mist text-sm mt-1">
            Total pendapatan terbagi: {formatRupiah(totalSplit)}
          </p>
        </div>
        <Button onClick={onAdd} leftIcon={<Plus className="w-4 h-4" />}>
          Tambah Anggota
        </Button>
      </div>

      {showAddMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={onCancel} />
          <div className="relative w-full max-w-lg bg-[#101C40] rounded-xl border border-white/10 shadow-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-chalk">
                {editingMemberId ? "Edit Anggota" : "Tambah Anggota"}
              </h3>
              <button
                onClick={onCancel}
                className="p-1.5 text-mist hover:text-chalk hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <FormInput
                placeholder="Nama Lengkap"
                value={newMember.name || ""}
                onChange={(e) =>
                  setNewMember({ ...newMember, name: e.target.value })
                }
              />
              <FormInput
                placeholder="Role (Developer, Designer, PM, dll)"
                value={newMember.role || ""}
                onChange={(e) =>
                  setNewMember({ ...newMember, role: e.target.value })
                }
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="ghost" onClick={onCancel}>
                Batal
              </Button>
              <Button onClick={onSave} isLoading={isSyncing}>
                {editingMemberId ? "Update & Sync" : "Simpan & Sync"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Revenue Distribution Charts */}
      {chartData.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar Chart */}
          <div className="bg-[#101C40] p-6 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-azure" />
              <h3 className="text-lg font-bold text-chalk">
                Pendapatan per Anggota
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis
                  stroke="#94a3b8"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  tickFormatter={(value) => `${(value / 1000000).toFixed(1)}jt`}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: "rgba(99, 102, 241, 0.1)" }}
                />
                <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-[#101C40] p-6 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="w-5 h-5 text-lime" />
              <h3 className="text-lg font-bold text-chalk">
                Distribusi Pendapatan
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={CustomPieLabel}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value, entry: any) => (
                    <span className="text-chalk/80 text-sm">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      {chartData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-azure/10 to-azure/10 border border-azure/20 rounded-xl p-4">
            <p className="text-azure text-sm font-medium mb-1">
              Top Performer
            </p>
            <p className="text-chalk text-xl font-bold">{chartData[0]?.name}</p>
            <p className="text-lime text-sm font-medium mt-1">
              {formatRupiah(chartData[0]?.revenue)}
            </p>
          </div>
          <div className="bg-gradient-to-br from-lime/10 to-forest/10 border border-lime/20 rounded-xl p-4">
            <p className="text-lime text-sm font-medium mb-1">
              Rata-rata Pendapatan
            </p>
            <p className="text-chalk text-xl font-bold">
              {formatRupiah(totalSplit / teamMembers.length)}
            </p>
          </div>
          <div className="bg-gradient-to-br from-forest/15 to-forest/5 border border-forest/30 rounded-xl p-4">
            <p className="text-lime/80 text-sm font-medium mb-1">
              Total Anggota
            </p>
            <p className="text-chalk text-xl font-bold">{teamMembers.length}</p>
            <p className="text-mist text-sm mt-1">anggota tim aktif</p>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mist/70" />
        <input
          type="text"
          placeholder="Cari nama atau role anggota..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#101C40] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-chalk placeholder-mist/40 focus:outline-none focus:ring-2 focus:ring-azure"
        />
      </div>

      {teamMembers.length === 0 ? (
        <div className="bg-[#101C40] rounded-xl border border-white/10 p-12 text-center">
          <Users className="w-12 h-12 text-mist/50 mx-auto mb-3" />
          <p className="text-mist/70">
            Belum ada anggota tim. Klik "Tambah Anggota" untuk memulai.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-[#101C40] rounded-xl border border-white/10">
          <table className="w-full text-left min-w-[600px] md:min-w-full">
            <thead className="bg-[#0B1430] text-mist text-sm uppercase">
              <tr>
                <th className="p-4 font-medium">Nama</th>
                <th className="p-4 font-medium">Role</th>
                <th className="p-4 font-medium text-right">Total Pendapatan</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredMembers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-mist/70">
                    Tidak ada anggota yang cocok dengan "{searchQuery}".
                  </td>
                </tr>
              ) : filteredMembers.map((member, index) => {
                const revenue = getMemberRevenue(member.id);
                return (
                  <tr
                    key={member.id}
                    className="text-chalk/80 hover:bg-white/[0.05] transition-colors"
                  >
                    <td className="p-4 font-medium text-chalk">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{
                            backgroundColor: COLORS[index % COLORS.length],
                          }}
                        />
                        {member.name}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded text-xs font-medium bg-azure/15 text-azure">
                        {member.role}
                      </span>
                    </td>
                    <td className="p-4 text-right font-medium text-lime">
                      {revenue > 0 ? formatRupiah(revenue) : "-"}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => onEdit(member)}
                          className="text-azure hover:text-azure/80 transition-colors p-2 hover:bg-white/10 rounded-lg"
                          title="Edit anggota"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(member.id)}
                          className="text-red-400 hover:text-red-300 transition-colors p-2 hover:bg-white/10 rounded-lg"
                          title="Hapus anggota"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
