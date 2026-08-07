import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";

// Pages
import Dashboard from "./pages/Dashboard";

// Uncomment these after you create the files
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Expenses from "./pages/Expenses";
// import Reports from "./pages/Reports";
// import Bills from "./pages/Bills";
// import Settings from "./pages/Settings";
// import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>

      {/* Redirect */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Public Pages */}
      {/* <Route path="/login" element={<Login />} /> */}
      {/* <Route path="/register" element={<Register />} /> */}

      {/* Protected Layout */}
      <Route element={<MainLayout />}>

        <Route path="/dashboard" element={<Dashboard />} />

        {/* Uncomment after creating these pages */}

        {/*
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/bills" element={<Bills />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />
        */}

      </Route>

    </Routes>
  );
}

export default App;