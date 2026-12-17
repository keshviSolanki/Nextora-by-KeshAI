// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// import Login from "./pages/Login";
// import Home from "./pages/Home";
// import AuthListener from "./components/auth/AuthListener";

// function AppRoutes() {
//   const { isAuthenticated, loading } = useSelector((state) => state.auth);

//   if (loading) return <h2>Checking authentication...</h2>;

//   return (
//     <Routes>
//       <Route
//         path="/login"
//         element={isAuthenticated ? <Navigate to="/home" /> : <Login />}
//       />

//       <Route
//         path="/home"
//         element={isAuthenticated ? <Home /> : <Navigate to="/login" />}
//       />

//       <Route path="*" element={<Navigate to="/home" />} />
//     </Routes>
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <AuthListener>
//         <AppRoutes />
//       </AuthListener>
//     </BrowserRouter>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "./pages/Login";
import Home from "./pages/Home";
import AuthListener from "./components/auth/AuthListener";

function AppRoutes() {
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  if (loading) {
    return <h2>Checking authentication...</h2>;
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/home" replace /> : <Login />}
      />

      <Route
        path="/home"
        element={isAuthenticated ? <Home /> : <Navigate to="/login" replace />}
      />

      <Route
        path="*"
        element={<Navigate to={isAuthenticated ? "/home" : "/login"} replace />}
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthListener>
        <AppRoutes />
      </AuthListener>
    </BrowserRouter>
  );
}

export default App;
