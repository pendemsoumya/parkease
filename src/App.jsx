import React, { useState } from "react";
import "./styles/App.css";
import LandingPage from "./components/LandingPage";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage";
import ForgotPasswordPage from "./components/ForgotPasswordPage";
import UserDashboard from "./components/UserDashboard";
import ProviderDashboard from "./components/ProviderDashboard";
import AdminDashboard from "./components/AdminDashboard";
import { mockBookings, mockProviders, mockUsers } from "./utils/mockData";

function App() {
  const [currentView, setCurrentView] = useState("landing");
  const [userRole, setUserRole] = useState(null);
  const [userData, setUserData] = useState(null);

  // Mock registered users (in real app this would be backend)
  const [registeredUsers, setRegisteredUsers] = useState([
    { email: "user@example.com", password: "123456", name: "Demo User" },
  ]);

  const handleRoleSelect = (role) => {
    setUserRole(role);
    setCurrentView("login");
  };

  const handleSignup = (newUser) => {
    const exists = registeredUsers.some((u) => u.email === newUser.email);
    if (exists) {
      alert("Email already registered. Please login.");
      setCurrentView("login");
      return;
    }

    setRegisteredUsers((prev) => [...prev, { ...newUser }]);
    alert("Account created successfully! You can now login.");
    setCurrentView("login");
  };

  const handleLogin = (credentials) => {
    const user = registeredUsers.find(
      (u) => u.email === credentials.email && u.password === credentials.password
    );

    if (!user) {
      alert("Invalid email or password. Please sign up first.");
      setCurrentView("signup");
      return;
    }

    setUserData({ role: userRole, id: 1, name: user.name, email: user.email });
    setCurrentView(userRole.toLowerCase());
  };

  const handleLogout = () => {
    setCurrentView("landing");
    setUserRole(null);
    setUserData(null);
  };

  const showForgotPassword = () => {
    setCurrentView("forgot");
  };

  const goBackToLogin = () => {
    setCurrentView("login");
  };

  return (
    <div className="App">
      {currentView === "landing" && (
        <LandingPage onRoleSelect={handleRoleSelect} />
      )}
      {currentView === "login" && (
        <LoginPage
          role={userRole}
          onLogin={handleLogin}
          onBack={() => setCurrentView("landing")}
          onSignup={() => setCurrentView("signup")}
          onForgotPassword={showForgotPassword}
        />
      )}
      {currentView === "signup" && (
        <SignupPage
          onSignup={handleSignup}
          onBack={() => setCurrentView("login")}
        />
      )}
      {currentView === "forgot" && (
        <ForgotPasswordPage onBack={goBackToLogin} />
      )}
      {currentView === "user" && userData && (
        <UserDashboard
          userData={userData}
          onLogout={handleLogout}
          bookings={mockBookings}
        />
      )}
      {currentView === "provider" && userData && (
        <ProviderDashboard
          userData={userData}
          onLogout={handleLogout}
          bookings={mockBookings}
        />
      )}
      {currentView === "admin" && userData && (
        <AdminDashboard
          userData={userData}
          onLogout={handleLogout}
          bookings={mockBookings}
          providers={mockProviders}
          users={mockUsers}
        />
      )}
    </div>
  );
}

export default App;
