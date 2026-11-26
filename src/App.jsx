import React, { useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";

import WholesalerDashboard from "./pages/wholesaler/Dashboard";
import WholesalerProducts from "./pages/wholesaler/Products";
import WholesalerInventory from "./pages/wholesaler/Inventory";
import WholesalerOrders from "./pages/wholesaler/Orders";
import WholesalerRetailers from "./pages/wholesaler/Retailers";

import RetailerDashboard from "./pages/retailer/Dashboard";
import Marketplace from "./pages/retailer/Marketplace";
import ProductDetails from "./pages/retailer/ProductDetails";
import Cart from "./pages/retailer/Cart";
import Payment from "./pages/retailer/Payment";
import RetailerOrders from "./pages/retailer/Orders";

import Profile from "./pages/Profile";
import Messages from "./pages/Messages";
import SavedSuppliers from "./pages/SavedSuppliers";
import Settings from "./pages/Settings";
import Help from "./pages/Help";
import SupplierDetails from "./pages/retailer/SupplierDetails";
import SellOnGrocerHub from "./pages/SellOnGrocerHub";
import InfoPage from "./pages/InfoPage";

function RouterView({ role, onRoleChange, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  const dashboardPath = "/dashboard";

  return (
    <Routes>
      <Route
        path="/login"
        element={
          role ? <Navigate to={dashboardPath} replace /> : <Login onRoleChange={onRoleChange} />
        }
      />
      <Route path="/privacy" element={<InfoPage type="privacy" />} />
      <Route path="/terms" element={<InfoPage type="terms" />} />
      <Route path="/contact" element={<InfoPage type="contact" />} />

      <Route element={<ProtectedRoute role={role} />}>
        <Route element={<AppLayout role={role} onLogout={onLogout} />}>
          <Route
            path="/dashboard"
            element={
              role === "wholesaler" ? <WholesalerDashboard /> : <RetailerDashboard />
            }
          />

          <Route path="/profile" element={<Profile role={role} />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/saved-suppliers" element={<SavedSuppliers />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/help" element={<Help />} />
          <Route path="/supplier/:supplierId" element={<SupplierDetails />} />
          <Route path="/sell-on-grocerhub" element={<SellOnGrocerHub />} />
          <Route path="/about" element={<InfoPage type="about" />} />
          <Route path="/returns" element={<InfoPage type="returns" />} />
          <Route path="/shipping" element={<InfoPage type="shipping" />} />
      <Route path="/disclaimer" element={<InfoPage type="disclaimer" />} />
      <Route path="/grievance" element={<InfoPage type="grievance" />} />
          <Route path="/faq" element={<InfoPage type="faq" />} />

          {role === "wholesaler" ? (
            <>
              <Route path="/products" element={<WholesalerProducts />} />
              <Route path="/inventory" element={<WholesalerInventory />} />
              <Route path="/orders" element={<WholesalerOrders />} />
              <Route path="/retailers" element={<WholesalerRetailers />} />
            </>
          ) : (
            <>
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/product/:productId" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/orders" element={<RetailerOrders />} />
            </>
          )}

          <Route path="*" element={<Navigate to={dashboardPath} replace />} />
        </Route>
      </Route>

      <Route
        path="*"
        element={<Navigate to={role ? location.pathname === "/login" ? dashboardPath : location.pathname : "/login"} replace />}
      />
    </Routes>
  );
}

export default function App() {
  const [role, setRole] = useState(() => localStorage.getItem("grocerhub-role") || "");

  const handleRoleChange = (nextRole) => {
    localStorage.setItem("grocerhub-role", nextRole);
    setRole(nextRole);
  };

  const handleLogout = () => {
    localStorage.removeItem("grocerhub-role");
    setRole("");
  };

  return <RouterView role={role} onRoleChange={handleRoleChange} onLogout={handleLogout} />;
}
