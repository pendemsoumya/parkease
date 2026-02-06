import React from 'react';

const ProviderDashboard = ({ userData, onLogout, bookings }) => {
  const totalRevenue = bookings.reduce((sum, booking) => sum + booking.amount, 0);
  const activeBookings = bookings.filter(b => b.status === 'active').length;
  const occupiedSlots = Math.floor(Math.random() * 10);

  return (
    <div className="dashboard provider-dashboard">
      <header className="dashboard-header">
        <div className="user-info">
          <h2>{userData.name}'s Parking Dashboard</h2>
          <span className="role-badge provider">Provider</span>
        </div>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </header>

      <div className="stats-grid">
        <div className="stat-card revenue">
          <h3>${totalRevenue}</h3>
          <p>Total Revenue</p>
        </div>
        <div className="stat-card active">
          <h3>{activeBookings}</h3>
          <p>Active Bookings</p>
        </div>
        <div className="stat-card occupied">
          <h3>{occupiedSlots}/20</h3>
          <p>Occupied Slots</p>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="recent-bookings">
          <h3>📈 Recent Bookings</h3>
          <div className="bookings-table">
            {bookings.slice(0, 5).map(booking => (
              <div key={booking.id} className="booking-row">
                <span>{booking.user}</span>
                <span>{booking.location}</span>
                <span>${booking.amount}</span>
                <span className={`status ${booking.status}`}>{booking.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboard;
