import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import ForgetPage from "./pages/ForgetPage";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/Dashboardpage";
import Dashboardpage from "./pages/Dashboardpage";
export default function App() {
  return (
    <div className="w-full h-dvh overflow-auto" data-theme="light">
      <BrowserRouter>
        <Routes>
          <Route path="/">
            <Route path="login" element={<LoginPage />} />
            <Route path="forget" element={<ForgetPage />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route path="staff" />
            <Route index element={<Dashboardpage />} />
            <Route path="menu" />
            <Route path="sales" />
          </Route>
          <Route path="/cashier">
            <Route path="food" />
            <Route path="dessert" />
            <Route path="drinks" />
            <Route path="sides" />
          </Route>
          <Route path="/orders">
            <Route path="inside" />
            <Route path="outside" />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
