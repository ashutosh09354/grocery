import React from "react";

export function StockStatus({ stock }) {
  const type = stock === 0 ? "out" : stock < 25 ? "low" : "in";
  const label = stock === 0 ? "Out of stock" : stock < 25 ? "Low stock" : "In stock";
  return <span className={`status ${type}`}>{label}</span>;
}

export function OrderStatus({ status }) {
  return <span className={`status order-${status.toLowerCase()}`}>{status}</span>;
}
