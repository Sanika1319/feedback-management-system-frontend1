import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import AdminDashboard from "./pages/AdminDashboard";

function App() {

  return (
    <BrowserRouter>
      <div className="app">
      <Routes>
        <Route path="/register" element={<RegisterPage />}></Route>
          <Route path="/login" element={<LoginPage />}></Route>
          <Route path="/dashboard" element={<DashboardPage/>}></Route>
            <Route
          path="/admin"
          element={<AdminDashboard />}
        />

      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;