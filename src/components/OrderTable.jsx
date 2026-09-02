import React from "react";
import { OrderStatus } from "./StatusBadge";

export default function OrderTable({ orders, action }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ORDER</th><th>RETAILER</th><th>ITEMS</th><th>AMOUNT</th>
            <th>STATUS</th><th>DATE</th>{action && <th>ACTION</th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td><b>{order.id}</b></td>
              <td>{order.retailer}</td>
              <td>{order.items}</td>
              <td><b>₹{order.amount.toLocaleString()}</b></td>
              <td><OrderStatus status={order.status} /></td>
              <td>{order.date}</td>
              {action && (
                <td>
                  <button className="small-btn" onClick={() => action(order)}>
                    {order.status === "Pending" ? "Accept" : order.status === "Processing" ? "Ship" : "View"}
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
