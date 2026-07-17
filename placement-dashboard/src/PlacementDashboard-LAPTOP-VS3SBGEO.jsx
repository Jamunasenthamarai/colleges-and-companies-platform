import React, { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from "recharts";
import {
  GraduationCap, Building2, TrendingUp, Users, IndianRupee,
  CalendarCheck, ChevronDown, Search, Bell
} from "lucide-react";

// ---------------------------------------------------------------------------
// Demo JSON data (stand-in for API data — matches the deliverable spec:
// "reusable components, JSON demo data")
// ---------------------------------------------------------------------------

const kpis = {
  placementPercentage: 78,
  eligibleStudents: 642,
  placedStudents: 501,
  companyVisits: 34,
  avgSalary: 6.4, // LPA
  highestSalary: 42, // LPA
};

const departmentData = [
  { dept: "CSE", eligible: 180, placed: 158 },
  { dept: "IT", eligible: 120, placed: 101 },
  { dept: "ECE", eligible: 140, placed: 98 },
  { dept: "EEE", eligible: 90, placed: 61 },
  { dept: "MECH", eligible: 70, placed: 44 },
  { dept: "CIVIL", eligible: 42, placed: 21 },
];

const salaryTrend = [
  { month: "Feb", avg: 5.1 },
  { month: "Mar", avg: 5.4 },
  { month: "Apr", avg: 5.8 },
  { month: "May", avg: 6.0 },
  { month: "Jun", avg: 6.2 },
  { month: "Jul", avg: 6.4 },
];

const interviewFunnel = [
  { name: "Applied", value: 642, color: "#93A5C4" },
  { name: "Shortlisted", value: 410, color: "#5B7FB5" },
  { name: "Interviewed", value: 298, color: "#2F5586" },
  { name: "Offered", value: 501, color: "#1B3A63" },
];

const upcomingDrives = [
  { company: "Zoho Corp", role: "Software Engineer", date: "12 Jul", eligible: "CSE, IT", status: "Confirmed" },
  { company: "TCS", role: "Systems Engineer", date: "15 Jul", eligible: "All Depts", status: "Confirmed" },
  { company: "Wipro HP", role: "Analyst", date: "18 Jul", eligible: "CSE, ECE", status: "Pending" },
  { company: "Cognizant", role: "GenC", date: "22 Jul", eligible: "All Depts", status: "Confirmed" },
  { company: "Freshworks", role: "Product Intern", date: "25 Jul", eligible: "CSE, IT", status: "Pending" },
];

const topRecruiters = [
  { company: "TCS", hires: 96 },
  { company: "Infosys", hires: 74 },
  { company: "Zoho", hires: 52 },
  { company: "Cognizant", hires: 48 },
  { company: "Wipro", hires: 39 },
];

// ---------------------------------------------------------------------------

const NAVY = "#1B3A63";
const NAVY_SOFT = "#5B7FB5";
const BG = "#F5F7FA";
const INK = "#16233B";
const SUBINK = "#64748B";
const LINE = "#E4E9F0";
const SUCCESS = "#1E8E5A";
const WARN = "#B7791F";

function KpiCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <div
      style={{
        background: "#fff",
        border: `1px solid ${LINE}`,
        borderRadius: 10,
        padding: "18px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        minWidth: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 12.5, fontWeight: 600, color: SUBINK, letterSpacing: 0.2 }}>{label}</span>
        <div
          style={{
            width: 30, height: 30, borderRadius: 8, background: accent + "1A",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}
        >
          <Icon size={16} color={accent} strokeWidth={2} />
        </div>
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, color: INK, letterSpacing: -0.5, fontFamily: "'IBM Plex Mono', monospace" }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 12.5, color: SUBINK }}>{sub}</div>}
    </div>
  );
}

function SectionCard({ title, action, children, style }) {
  return (
    <div
      style={{
        background: "#fff",
        border: `1px solid ${LINE}`,
        borderRadius: 10,
        padding: "18px 20px 20px",
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <h3 style={{ margin: 0, fontSize: 14.5, fontWeight: 700, color: INK }}>{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}

function StatusPill({ status }) {
  const confirmed = status === "Confirmed";
  return (
    <span
      style={{
        fontSize: 11.5,
        fontWeight: 600,
        padding: "3px 9px",
        borderRadius: 999,
        background: confirmed ? SUCCESS + "1A" : WARN + "1A",
        color: confirmed ? SUCCESS : WARN,
        whiteSpace: "nowrap",
      }}
    >
      {status}
    </span>
  );
}

export default function PlacementDashboard() {
  const [dept, setDept] = useState("All Departments");

  const filteredDept = useMemo(() => {
    if (dept === "All Departments") return departmentData;
    return departmentData.filter((d) => d.dept === dept);
  }, [dept]);

  return (
    <div style={{ background: BG, minHeight: "100%", fontFamily: "'Inter', -apple-system, sans-serif", color: INK }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@600;700&display=swap');
        * { box-sizing: border-box; }
        .grid-2 { display: grid; grid-template-columns: 1.5fr 1fr; gap: 16px; }
        .grid-kpi { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
        .grid-bottom { display: grid; grid-template-columns: 1.6fr 1fr; gap: 16px; }
        table.pd-table { width: 100%; border-collapse: collapse; }
        table.pd-table th { text-align: left; font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.04em;
          color: ${SUBINK}; font-weight: 600; padding: 0 10px 10px; border-bottom: 1px solid ${LINE}; }
        table.pd-table td { font-size: 13.5px; padding: 11px 10px; border-bottom: 1px solid ${LINE}; color: ${INK}; }
        table.pd-table tr:last-child td { border-bottom: none; }
        @media (max-width: 900px) {
          .grid-kpi { grid-template-columns: repeat(2, 1fr); }
          .grid-2, .grid-bottom { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Top bar */}
      <div
        style={{
          background: "#fff",
          borderBottom: `1px solid ${LINE}`,
          padding: "14px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32, height: 32, borderRadius: 8, background: NAVY,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <GraduationCap size={17} color="#fff" strokeWidth={2.2} />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: -0.2 }}>Combo Square</div>
            <div style={{ fontSize: 11.5, color: SUBINK, fontWeight: 500 }}>Placement Dashboard</div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex", alignItems: "center", gap: 8, background: BG,
              border: `1px solid ${LINE}`, borderRadius: 8, padding: "7px 12px", width: 220,
            }}
          >
            <Search size={14} color={SUBINK} />
            <span style={{ fontSize: 13, color: SUBINK }}>Search students, companies…</span>
          </div>
          <Bell size={17} color={SUBINK} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 30, height: 30, borderRadius: "50%", background: NAVY_SOFT,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontSize: 12.5, fontWeight: 700,
              }}
            >
              PC
            </div>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Placement Cell</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "22px 28px 40px", maxWidth: 1240, margin: "0 auto" }}>
        {/* Heading row + filter */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, flexWrap: "wrap", gap: 10 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 21, fontWeight: 800, letterSpacing: -0.4 }}>Placement Overview</h1>
            <div style={{ fontSize: 13, color: SUBINK, marginTop: 3 }}>Academic Year 2025–26 · Updated Jul 9, 2026</div>
          </div>

          <div style={{ position: "relative" }}>
            <select
              value={dept}
              onChange={(e) => setDept(e.target.value)}
              style={{
                appearance: "none",
                background: "#fff",
                border: `1px solid ${LINE}`,
                borderRadius: 8,
                padding: "9px 34px 9px 14px",
                fontSize: 13,
                fontWeight: 600,
                color: INK,
                cursor: "pointer",
              }}
            >
              <option>All Departments</option>
              {departmentData.map((d) => (
                <option key={d.dept}>{d.dept}</option>
              ))}
            </select>
            <ChevronDown size={14} style={{ position: "absolute", right: 12, top: 11, pointerEvents: "none", color: SUBINK }} />
          </div>
        </div>

        {/* KPI row */}
        <div className="grid-kpi" style={{ marginBottom: 16 }}>
          <KpiCard icon={TrendingUp} label="Placement %" value={`${kpis.placementPercentage}%`} sub={`${kpis.placedStudents} of ${kpis.eligibleStudents} placed`} accent={NAVY} />
          <KpiCard icon={Users} label="Eligible Students" value={kpis.eligibleStudents} sub="Across 6 departments" accent={NAVY_SOFT} />
          <KpiCard icon={Building2} label="Company Visits" value={kpis.companyVisits} sub="This placement season" accent={SUCCESS} />
          <KpiCard icon={IndianRupee} label="Avg. Salary" value={`₹${kpis.avgSalary} LPA`} sub={`Highest offer ₹${kpis.highestSalary} LPA`} accent={WARN} />
        </div>

        {/* Row: department chart + interview funnel */}
        <div className="grid-2" style={{ marginBottom: 16 }}>
          <SectionCard title="Department-wise Placement" action={<span style={{ fontSize: 12, color: SUBINK }}>Eligible vs Placed</span>}>
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={filteredDept} barGap={6} margin={{ left: -18, top: 4 }}>
                <CartesianGrid stroke={LINE} vertical={false} />
                <XAxis dataKey="dept" tick={{ fontSize: 12, fill: SUBINK }} axisLine={{ stroke: LINE }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: SUBINK }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 12.5 }}
                  cursor={{ fill: "#F0F3F8" }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="eligible" name="Eligible" fill="#C7D2E3" radius={[4, 4, 0, 0]} />
                <Bar dataKey="placed" name="Placed" fill={NAVY} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </SectionCard>

          <SectionCard title="Interview Analytics">
            <ResponsiveContainer width="100%" height={230}>
              <PieChart>
                <Pie
                  data={interviewFunnel}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={82}
                  paddingAngle={2}
                >
                  {interviewFunnel.map((entry, i) => (
                    <Cell key={i} fill={entry.color} stroke="#fff" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 12.5 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 6 }}>
              {interviewFunnel.map((f) => (
                <div key={f.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12.5 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <span style={{ width: 9, height: 9, borderRadius: "50%", background: f.color, display: "inline-block" }} />
                    <span style={{ color: SUBINK }}>{f.name}</span>
                  </div>
                  <span style={{ fontWeight: 700 }}>{f.value}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Row: salary trend + top recruiters */}
        <div className="grid-2" style={{ marginBottom: 16 }}>
          <SectionCard title="Salary Reports · 6-Month Trend" action={<span style={{ fontSize: 12, color: SUBINK }}>Average CTC (LPA)</span>}>
            <ResponsiveContainer width="100%" height={210}>
              <LineChart data={salaryTrend} margin={{ left: -18, top: 4 }}>
                <CartesianGrid stroke={LINE} vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: SUBINK }} axisLine={{ stroke: LINE }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: SUBINK }} axisLine={false} tickLine={false} domain={[4, 8]} />
                <Tooltip contentStyle={{ borderRadius: 8, border: `1px solid ${LINE}`, fontSize: 12.5 }} />
                <Line type="monotone" dataKey="avg" stroke={NAVY} strokeWidth={2.5} dot={{ r: 3.5, fill: NAVY }} />
              </LineChart>
            </ResponsiveContainer>
          </SectionCard>

          <SectionCard title="Top Recruiters">
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
              {topRecruiters.map((r) => {
                const pct = Math.round((r.hires / topRecruiters[0].hires) * 100);
                return (
                  <div key={r.company}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                      <span style={{ fontWeight: 600 }}>{r.company}</span>
                      <span style={{ color: SUBINK }}>{r.hires} hires</span>
                    </div>
                    <div style={{ height: 6, background: BG, borderRadius: 4, overflow: "hidden" }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: NAVY_SOFT, borderRadius: 4 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Upcoming drives table */}
        <SectionCard
          title="Upcoming Campus Drives"
          action={
            <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: SUBINK, fontWeight: 600 }}>
              <CalendarCheck size={13} /> Placement Calendar
            </span>
          }
        >
          <table className="pd-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Date</th>
                <th>Eligible Depts</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {upcomingDrives.map((d) => (
                <tr key={d.company + d.date}>
                  <td style={{ fontWeight: 600 }}>{d.company}</td>
                  <td>{d.role}</td>
                  <td>{d.date}</td>
                  <td style={{ color: SUBINK }}>{d.eligible}</td>
                  <td><StatusPill status={d.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>
      </div>
    </div>
  );
}
