import React from "react";

export default function StatCard({ icon: Icon, label, value, change, warning }) {
  return (
    <div className="stat-card">
      <div className="stat-icon"><Icon size={20} /></div>
      <div className="stat-copy">
        <span>{label}</span>
        <strong>{value}</strong>
        <small className={warning ? "warning-text" : "positive"}>{change}</small>
      </div>
    </div>
  );
}
