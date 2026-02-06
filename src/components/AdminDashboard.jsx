// src/components/AdminDashboard.jsx
import React, { useState } from "react";

const AdminDashboard = ({ onLogout, adminName = "Admin" }) => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);
  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    closeSidebar();
  };

  // Mock logged‑in user (replace with your auth later)
  const [currentUser] = useState({
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+91 98765 43210",
    role: "user",
  });

  // All users in the system (admin can edit)
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      phone: "+91 98765 43210",
      role: "user",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+91 87654 32109",
      role: "user",
    },
  ]);

  const [editingUser, setEditingUser] = useState(null); // user being edited
  const [editForm, setEditForm] = useState({});

  const startEdit = (user) => {
    setEditingUser(user.id);
    setEditForm({ ...user });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const saveEdit = () => {
    setUsers((prev) =>
      prev.map((u) => (u.id === editingUser ? { ...editForm } : u))
    );
    setEditingUser(null);
  };

  const cancelEdit = () => {
    setEditingUser(null);
  };

  // Settings state (from your previous code)
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    twoFactorAuth: true,
    autoLogout: true,
    darkMode: false,
    analyticsTracking: true,
  });

  const toggleSetting = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const sidebarItems = [
    { id: "dashboard", icon: "📊", label: "Dashboard" },
    { id: "users", icon: "👥", label: "Users" },
    { id: "providers", icon: "🏢", label: "Providers" },
    { id: "analytics", icon: "📈", label: "Analytics" },
    { id: "profile", icon: "👤", label: "Profile" },
    { id: "notifications", icon: "🔔", label: "Notifications" },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];

  return (
    <div className="dashboard admin-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="user-info">
          <button className="hamburger-btn" onClick={toggleSidebar}>
            ☰
          </button>
          <h2>🚗 ParkEase Admin</h2>
          <span className="role-badge admin">Admin</span>
        </div>
        <div className="header-actions">
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <div
        className={`sidebar ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sidebar-content">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => handleTabClick(item.id)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Overlay that closes sidebar when clicked outside */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar}></div>
      )}

      {/* Main content */}
      <main className="dashboard-content">
        <div className="tab-content">
          {/* Dashboard */}
          {activeTab === "dashboard" && (
            <div className="home-section">
              <h2>👋 Welcome, {adminName}</h2>
              <p>Here’s an overview of your parking management platform.</p>
              <div className="loading">Dashboard content will be shown here.</div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <div className="tab-content">
              <h2>👥 Users Management</h2>
              <p>Manage all registered users here.</p>

              <table className="users-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      {editingUser === user.id ? (
                        <>
                          <td>{user.id}</td>
                          <td>
                            <input
                              name="name"
                              value={editForm.name}
                              onChange={handleEditChange}
                            />
                          </td>
                          <td>
                            <input
                              name="email"
                              value={editForm.email}
                              onChange={handleEditChange}
                            />
                          </td>
                          <td>
                            <input
                              name="phone"
                              value={editForm.phone}
                              onChange={handleEditChange}
                            />
                          </td>
                          <td>{user.role}</td>
                          <td>
                            <button onClick={saveEdit}>Save</button>
                            <button onClick={cancelEdit}>Cancel</button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td>{user.id}</td>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>{user.phone}</td>
                          <td>{user.role}</td>
                          <td>
                            <button onClick={() => startEdit(user)}>Edit</button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Providers */}
          {activeTab === "providers" && (
            <div className="tab-content">
              <h2>🏢 Providers Management</h2>
              <p>Manage parking providers and their locations.</p>
              <div className="loading">Provider table will be shown here.</div>
            </div>
          )}

          {/* Analytics */}
          {activeTab === "analytics" && (
            <div className="tab-content">
              <h2>📈 Analytics</h2>
              <p>Detailed reports and insights for the platform.</p>
              <div className="loading">Analytics charts will be shown here.</div>
            </div>
          )}

          {/* Profile */}
          {activeTab === "profile" && (
            <div className="tab-content">
              <h2>👤 Admin Profile</h2>
              <p>Manage your admin profile and preferences.</p>
              <div className="loading">Profile form will be shown here.</div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <div className="tab-content">
              <h2>🔔 Notifications</h2>
              <p>View and manage system notifications.</p>
              <div className="loading">Notifications list will be shown here.</div>
            </div>
          )}

          {/* Settings */}
          {activeTab === "settings" && (
            <div className="home-section">
              <h2>⚙️ Settings</h2>
              <p className="mb-3">
                Manage account and system preferences in one place.
              </p>

              {/* Notification Settings */}
              <div className="settings-list mb-3">
                <h3 className="mb-2">Notification Settings</h3>

                <div className="settings-item">
                  <div>
                    <div className="settings-label">Email Notifications</div>
                    <div className="settings-description">
                      Receive alerts via email when important events occur.
                    </div>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={settings.emailNotifications}
                      onChange={() => toggleSetting("emailNotifications")}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="settings-item">
                  <div>
                    <div className="settings-label">Push Notifications</div>
                    <div className="settings-description">
                      Get instant alerts on your device.
                    </div>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={settings.pushNotifications}
                      onChange={() => toggleSetting("pushNotifications")}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>

              {/* Security Settings */}
              <div className="settings-list mb-3">
                <h3 className="mb-2">Security Settings</h3>

                <div className="settings-item">
                  <div>
                    <div className="settings-label">Two‑Factor Authentication</div>
                    <div className="settings-description">
                      Add an extra layer of protection to your account.
                    </div>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={settings.twoFactorAuth}
                      onChange={() => toggleSetting("twoFactorAuth")}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="settings-item">
                  <div>
                    <div className="settings-label">Auto Logout after Inactivity</div>
                    <div className="settings-description">
                      Automatically log out when you’re idle for too long.
                    </div>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={settings.autoLogout}
                      onChange={() => toggleSetting("autoLogout")}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>

              {/* Appearance */}
              <div className="settings-list mb-3">
                <h3 className="mb-2">Appearance</h3>

                <div className="settings-item">
                  <div>
                    <div className="settings-label">Dark Mode</div>
                    <div className="settings-description">
                      Switch between light and dark themes.
                    </div>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={settings.darkMode}
                      onChange={() => toggleSetting("darkMode")}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>

              {/* Privacy */}
              <div className="settings-list">
                <h3 className="mb-2">Privacy</h3>

                <div className="settings-item">
                  <div>
                    <div className="settings-label">Analytics Tracking</div>
                    <div className="settings-description">
                      Allow the app to collect anonymous usage data to improve performance.
                    </div>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={settings.analyticsTracking}
                      onChange={() => toggleSetting("analyticsTracking")}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
