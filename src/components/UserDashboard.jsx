// src/components/UserDashboard.jsx
import React, { useState } from "react";

const UserDashboard = ({ userData, onLogout, bookings }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("search");
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingStep, setBookingStep] = useState("select-slot"); // 'select-slot', 'booking-details', 'payment'

  // Booking form state
  const [selectedDate, setSelectedDate] = useState("");
  const [startTimeHour, setStartTimeHour] = useState("09");
  const [startTimeAmPm, setStartTimeAmPm] = useState("AM");
  const [endTimeHour, setEndTimeHour] = useState("11");
  const [endTimeAmPm, setEndTimeAmPm] = useState("AM");
  const [durationHours, setDurationHours] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [paymentDone, setPaymentDone] = useState(false);
  const [vehicleType, setVehicleType] = useState("car"); // "car" | "bike" | "bus" | "truck"

  const availableSlots = [
    {
      id: 1,
      name: "Hyderabad Central Mall",
      availability: "8/10",
      hourlyRate: 2,
      serviceFee: 0.5,
      distance: "1.2km",
    },
    {
      id: 2,
      name: "Hitech City Metro",
      availability: "5/12",
      hourlyRate: 1.5,
      serviceFee: 0.3,
      distance: "2.1km",
    },
    {
      id: 3,
      name: "Gachibowli Stadium",
      availability: "10/15",
      hourlyRate: 3,
      serviceFee: 0.7,
      distance: "3.5km",
    },
  ];

  const nearbySlots = [
    {
      id: 1,
      name: "Hyderabad Central Mall",
      distance: "1.2 km",
      price: 2.0,
      availability: "8/10",
      rating: 4.7,
    },
    {
      id: 2,
      name: "Hitech City Metro",
      distance: "2.1 km",
      price: 1.5,
      availability: "5/12",
      rating: 4.5,
    },
    {
      id: 3,
      name: "Gachibowli Stadium",
      distance: "3.5 km",
      price: 3.0,
      availability: "10/15",
      rating: 4.8,
    },
  ];

  const stats = {
    activeBookings: 2,
    totalSpent: 450,
    savedSpots: 3,
    totalBookings: 12,
  };

  // Helper: convert 12‑hour (hour + ampm) → 24‑hour HH:mm
  const to24Hour = (hour12, ampm) => {
    let hour = parseInt(hour12, 10);
    if (ampm === "PM" && hour !== 12) hour += 12;
    if (ampm === "AM" && hour === 12) hour = 0;
    return hour < 10 ? `0${hour}:00` : `${hour}:00`;
  };

  // Helper: convert "HH:mm" → "1–12 AM/PM" (9:00 AM, 2:30 PM)
  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    const [hoursStr, minutes] = timeStr.split(":");
    let hours = parseInt(hoursStr, 10);
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 becomes 12
    return `${hours}:${minutes} ${ampm}`;
  };

  const calculateDuration = (start, end) => {
    if (!start || !end) return 0;
    const startDate = new Date(selectedDate + "T" + start);
    const endDate = new Date(selectedDate + "T" + end);
    const diffMs = endDate - startDate;
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60)));
  };

  const handleTimeChange = () => {
    const start24 = to24Hour(startTimeHour, startTimeAmPm);
    const end24 = to24Hour(endTimeHour, endTimeAmPm);

    const hours = calculateDuration(start24, end24);
    setDurationHours(hours);

    if (selectedSlot && hours > 0) {
      const baseCost = hours * selectedSlot.hourlyRate; // ₹2 × 3h = ₹6
      const extraCost = hours * selectedSlot.serviceFee; // ₹0.5 × 3h = ₹1.5
      const total = baseCost + extraCost;

      setTotalAmount(total);
    }
  };

  const selectSlot = (slot) => {
    setSelectedSlot(slot);
    setBookingStep("booking-details");
    setPaymentDone(false); // reset for new booking
  };

  const continueToPayment = () => {
    const start24 = to24Hour(startTimeHour, startTimeAmPm);
    const end24 = to24Hour(endTimeHour, endTimeAmPm);

    if (!selectedDate || !start24 || !end24 || durationHours === 0) {
      alert("Please fill all details");
      return;
    }
    setBookingStep("payment");
  };

  const handlePayment = () => {
    if (paymentDone) return;

    const newBooking = {
      id: Date.now(),
      slotName: selectedSlot.name,
      location: selectedSlot.location || "Hyderabad",
      date: selectedDate,
      startTime: to24Hour(startTimeHour, startTimeAmPm),
      endTime: to24Hour(endTimeHour, endTimeAmPm),
      duration: durationHours,
      amount: totalAmount,
      status: "upcoming",
      vehicleType, // ← added
      paymentMethod: "card", // or whatever you selected
    };

    // If you have a setBookings prop, do:
    // setBookings([...bookings, newBooking]);

    setPaymentDone(true);
    alert("✅ Done successfully! Payment completed.");
  };

  const handleBackToDetails = () => {
    setBookingStep("booking-details");
    setPaymentDone(false);
  };

  const sidebarItems = [
    { id: "search", icon: "🔍", label: "Search Parking", tab: "search" },
    { id: "map", icon: "🗺️", label: "Map View", tab: "map" },
    { id: "profile", icon: "👤", label: "Profile", tab: "profile" },
    { id: "history", icon: "📋", label: "Booking History", tab: "history" },
  ];

  // Recent bookings (latest 5, full booking history style)
  const recentBookings = [...bookings]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  // Mock click handler for a booking card
  const handleBookingClick = (booking) => {
    alert(
      `You tapped: ${booking.slotName}\n${booking.date} | ${formatTime(booking.startTime)} - ${formatTime(booking.endTime)}`
    );
  };

  // --- Profile state ---
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editUser, setEditUser] = useState({
    name: userData?.name || "",
    email: userData?.email || "",
    phone: userData?.phone || "",
    location: userData?.location || "",
  });

  const handleEditProfile = () => {
    setIsEditingProfile(true);
  };

  const handleSaveProfile = () => {
    // Update userData with edited values
    userData.name = editUser.name;
    userData.email = editUser.email;
    userData.phone = editUser.phone;
    userData.location = editUser.location;

    setIsEditingProfile(false);
    alert("Profile updated successfully!");
  };

  // --- History filter state ---
  const [historyFilter, setHistoryFilter] = useState("all"); // "all" | "active" | "upcoming" | "past"

  // Helper: can this booking be cancelled?
  const canCancel = (booking) =>
    booking.status === "upcoming" || booking.status === "active";

  // Helper: can this booking be rebooked?
  const canBookAgain = (booking) =>
    ["completed", "cancelled"].includes(booking.status);

  const handleCancel = (booking) => {
    if (!canCancel(booking)) return;

    if (
      window.confirm(
        `Are you sure you want to cancel "${booking.slotName}" on ${booking.date}?`
      )
    ) {
      // Update status to "cancelled"
      const updatedBookings = bookings.map((b) =>
        b.id === booking.id ? { ...b, status: "cancelled" } : b
      );

      // If you have a setBookings prop:
      // setBookings(updatedBookings);

      alert("Booking cancelled successfully.");
    }
  };

  const handleBookAgain = (booking) => {
    if (!canBookAgain(booking)) return;

    // In your case, this just starts a new booking flow with the same slot
    const slot = availableSlots.find((s) => s.name === booking.slotName);
    if (slot) {
      selectSlot(slot);
    } else {
      alert("Slot not found, but you can search for it.");
    }
  };

  return (
    <div className="dashboard user-dashboard">
      {/* Header – only title and notifications */}
      <header className="dashboard-header">
        <div className="user-info">
          <button
            className="sidebar-toggle"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 18L20 18M4 12L20 12M4 6L20 6"
                stroke="#1e293b"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <h2>🚗 ParkEase</h2>
          <span className="role-badge user">User</span>
        </div>

        <div className="header-actions">
          <button className="notification-btn" title="Notifications">
            🔔
          </button>
        </div>
      </header>

      <div className="dashboard-wrapper">
        {/* Sidebar */}
        <div className={`sidebar ${isSidebarOpen ? "sidebar-open" : ""}`}>
          <div className="sidebar-content">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                className={`sidebar-item ${activeTab === item.tab ? "active" : ""}`}
                onClick={() => setActiveTab(item.tab)}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span className="sidebar-label">{item.label}</span>
              </button>
            ))}

            {/* Logout button at bottom of sidebar */}
            <button className="sidebar-item logout-item" onClick={onLogout}>
              <span className="sidebar-icon">🚪</span>
              <span className="sidebar-label">Logout</span>
            </button>
          </div>
        </div>

        {isSidebarOpen && (
          <div
            className="sidebar-overlay"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        <main className="dashboard-content">
          {/* Home Tab (ParkEase home style) */}
          {activeTab === "search" && bookingStep === "select-slot" && (
            <div className="tab-content">
              <section className="home-section">
                <h2>📍 ParkEase Home</h2>

                {/* Search Bar */}
                <div className="search-bar">
                  <span className="search-icon">🔍</span>
                  <input
                    type="text"
                    placeholder="Enter location (e.g., Hitech City, Gachibowli)"
                  />
                  <button className="search-btn">Search</button>
                </div>

                {/* Quick Stats */}
                <div className="stats-grid">
                  <div className="stat-card active">
                    <span className="stat-icon">📅</span>
                    <h3>{stats.activeBookings}</h3>
                    <p>Active Bookings</p>
                  </div>
                  <div className="stat-card revenue">
                    <span className="stat-icon">💰</span>
                    <h3>₹{stats.totalSpent}</h3>
                    <p>Total Spent</p>
                  </div>
                  <div className="stat-card">
                    <span className="stat-icon">❤️</span>
                    <h3>{stats.savedSpots}</h3>
                    <p>Saved Spots</p>
                  </div>
                  <div className="stat-card">
                    <span className="stat-icon">🔄</span>
                    <h3>{stats.totalBookings}</h3>
                    <p>Total Bookings</p>
                  </div>
                </div>

                {/* Upcoming Booking */}
                {bookings.filter((b) => b.status === "upcoming").length === 0 ? (
                  <section className="upcoming-booking-section">
                    <h3>🚀 Upcoming Booking</h3>
                    <p>No upcoming bookings.</p>
                  </section>
                ) : (
                  bookings
                    .filter((b) => b.status === "upcoming")
                    .slice(0, 1)
                    .map((booking) => (
                      <section key={booking.id} className="upcoming-booking-section">
                        <h3>🚀 Upcoming Booking</h3>
                        <div className="parking-slots">
                          <div className="parking-slot upcoming">
                            <div className="slot-info">
                              <h4>{booking.slotName}</h4>
                              <p>
                                <span className="location-icon">📍</span> {booking.location}
                              </p>
                              <p>
                                {booking.date} | {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
                              </p>
                              <p>
                                <span className="vehicle-icon">🚗</span> {booking.vehicleType?.toUpperCase()}
                              </p>
                              <p>
                                <span className="payment-icon">💳</span> {booking.paymentMethod}
                              </p>
                            </div>
                            <div className="slot-actions">
                              <span className="status upcoming">UPCOMING</span>
                            </div>
                          </div>
                        </div>
                      </section>
                    ))
                )}

                {/* Recent Bookings (like nearby parking, touch‑able) */}
                <section className="recent-bookings-section">
                  <h3>🕒 Recent Bookings</h3>
                  {recentBookings.length === 0 ? (
                    <p>No recent bookings.</p>
                  ) : (
                    <div className="parking-slots">
                      {recentBookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="parking-slot booking-slot"
                          onClick={() => handleBookingClick(booking)}
                        >
                          <div className="slot-info">
                            <h4>{booking.slotName}</h4>
                            <p>
                              <span className="location-icon">📍</span> {booking.location || "Hyderabad"}
                            </p>
                            <p>
                              {booking.date} | {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
                            </p>
                            <p>
                              <span className="vehicle-icon">
                                {booking.vehicleType === "bike" ? "🏍️" :
                                 booking.vehicleType === "bus" ? "🚌" :
                                 booking.vehicleType === "truck" ? "🚚" : "🚗"}
                              </span> {booking.vehicleType?.toUpperCase()}
                            </p>
                            <p>
                              Duration: {booking.duration}h | ₹{booking.amount}
                            </p>
                          </div>
                          <div className="slot-actions">
                            <span className={`status ${booking.status || "completed"}`}>
                              {booking.status?.toUpperCase() || "COMPLETED"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* Nearby Parking */}
                <section className="nearby-parking-section">
                  <h3>📍 Nearby Parking</h3>
                  <div className="parking-slots">
                    {nearbySlots.map((slot) => (
                      <div key={slot.id} className="parking-slot">
                        <div className="slot-info">
                          <h4>{slot.name}</h4>
                          <p>
                            <span className="location-icon">📍</span> {slot.distance}
                          </p>
                          <p>Available: {slot.availability}</p>
                          <p>
                            <span className="rating-icon">⭐</span> {slot.rating}
                          </p>
                        </div>
                        <div className="slot-actions">
                          <div className="slot-price">₹{slot.price}/hr</div>
                          <button
                            className="book-btn"
                            onClick={() => selectSlot(slot)}
                          >
                            🚗 Book Now
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </section>
            </div>
          )}

          {/* Booking Details */}
          {activeTab === "search" && bookingStep === "booking-details" && (
            <div className="tab-content">
              <div className="booking-section">
                <div className="booking-header">
                  <button
                    className="back-btn"
                    onClick={() => setBookingStep("select-slot")}
                  >
                    ← Back
                  </button>
                  <h3>📅 Booking Details</h3>
                </div>

                <div className="booking-form">
                  <div className="selected-location">{selectedSlot?.name}</div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Date</label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-row time-row">
                    <div className="form-group">
                      <label>Start Time</label>
                      <div className="time-input-group">
                        <select
                          value={startTimeHour}
                          onChange={(e) => {
                            setStartTimeHour(e.target.value);
                            handleTimeChange();
                          }}
                        >
                          {Array.from({ length: 12 }, (_, i) => {
                            const h = i + 1;
                            const hStr = h < 10 ? `0${h}` : `${h}`;
                            return (
                              <option key={h} value={hStr}>
                                {h}
                              </option>
                            );
                          })}
                        </select>
                        <select
                          value={startTimeAmPm}
                          onChange={(e) => {
                            setStartTimeAmPm(e.target.value);
                            handleTimeChange();
                          }}
                        >
                          <option value="AM">AM</option>
                          <option value="PM">PM</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>End Time</label>
                      <div className="time-input-group">
                        <select
                          value={endTimeHour}
                          onChange={(e) => {
                            setEndTimeHour(e.target.value);
                            handleTimeChange();
                          }}
                        >
                          {Array.from({ length: 12 }, (_, i) => {
                            const h = i + 1;
                            const hStr = h < 10 ? `0${h}` : `${h}`;
                            return (
                              <option key={h} value={hStr}>
                                {h}
                              </option>
                            );
                          })}
                        </select>
                        <select
                          value={endTimeAmPm}
                          onChange={(e) => {
                            setEndTimeAmPm(e.target.value);
                            handleTimeChange();
                          }}
                        >
                          <option value="AM">AM</option>
                          <option value="PM">PM</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Type */}
                  <div className="form-group">
                    <label>Vehicle Type</label>
                    <div className="vehicle-options">
                      <label className="vehicle-option">
                        <input
                          type="radio"
                          name="vehicleType"
                          value="car"
                          checked={vehicleType === "car"}
                          onChange={(e) => setVehicleType(e.target.value)}
                        />
                        🚗 Car
                      </label>
                      <label className="vehicle-option">
                        <input
                          type="radio"
                          name="vehicleType"
                          value="bike"
                          checked={vehicleType === "bike"}
                          onChange={(e) => setVehicleType(e.target.value)}
                        />
                        🏍️ Bike
                      </label>
                      <label className="vehicle-option">
                        <input
                          type="radio"
                          name="vehicleType"
                          value="bus"
                          checked={vehicleType === "bus"}
                          onChange={(e) => setVehicleType(e.target.value)}
                        />
                        🚌 Bus
                      </label>
                      <label className="vehicle-option">
                        <input
                          type="radio"
                          name="vehicleType"
                          value="truck"
                          checked={vehicleType === "truck"}
                          onChange={(e) => setVehicleType(e.target.value)}
                        />
                        🚚 Truck
                      </label>
                    </div>
                  </div>

                  {durationHours > 0 && selectedSlot && (
                    <div className="cost-breakdown">
                      <div className="summary-item">
                        <div>
                          <h4>Parking Fee</h4>
                          <p>{selectedSlot.hourlyRate} ₹/hr × {durationHours}h</p>
                        </div>
                        <span>₹{(durationHours * selectedSlot.hourlyRate).toFixed(2)}</span>
                      </div>
                      <div className="summary-item">
                        <div>
                          <h4>Service Fee</h4>
                          <p>{selectedSlot.serviceFee} ₹/hr × {durationHours}h</p>
                        </div>
                        <span>₹{(durationHours * selectedSlot.serviceFee).toFixed(2)}</span>
                      </div>
                      <div className="summary-item">
                        <div>
                          <h4>Total Payable</h4>
                        </div>
                        <span>₹{totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  )}

                  <button
                    className="continue-payment-btn"
                    onClick={continueToPayment}
                    disabled={!selectedDate || durationHours === 0}
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Payment Screen */}
          {activeTab === "search" && bookingStep === "payment" && (
            <div className="tab-content">
              <div className="booking-section">
                <div className="booking-header">
                  <button
                    className="back-btn"
                    onClick={handleBackToDetails}
                    disabled={paymentDone}
                  >
                    ← Back
                  </button>
                  <h3>💳 Payment</h3>
                </div>

                <div className="payment-summary">
                  <div className="summary-item">
                    <div>
                      <h4>{selectedSlot?.name}</h4>
                      <p>
                        {selectedDate} |{" "}
                        {formatTime(to24Hour(startTimeHour, startTimeAmPm))}{" "}
                        - {formatTime(to24Hour(endTimeHour, endTimeAmPm))}{" "}
                        ({durationHours}h)
                      </p>
                      <p>
                        <span className="vehicle-icon">
                          {vehicleType === "bike" ? "🏍️" :
                           vehicleType === "bus" ? "🚌" :
                           vehicleType === "truck" ? "🚚" : "🚗"}
                        </span> {vehicleType.toUpperCase()}
                      </p>
                    </div>
                    <span>₹{totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="payment-methods">
                  <h4>Select Payment Method</h4>
                  <div className="payment-options">
                    <label className="payment-option">
                      <input type="radio" name="paymentMethod" value="card" />
                      <span className="payment-icon">💳</span> Card
                    </label>
                    <label className="payment-option">
                      <input type="radio" name="paymentMethod" value="upi" />
                      <span className="payment-icon">📱</span> UPI
                    </label>
                  </div>
                </div>

                <button
                  className="confirm-booking-btn"
                  disabled={paymentDone}
                  onClick={handlePayment}
                >
                  {paymentDone ? "Payment Done" : "Pay / Done"}
                </button>
              </div>
            </div>
          )}

          {/* Map View Tab */}
          {activeTab === "map" && (
            <div className="tab-content">
              <div className="map-section">
                <button className="back-btn" onClick={() => setActiveTab("search")}>
                  ← Back
                </button>
                <h2>🗺️ Map View</h2>
                <div className="map-placeholder">🗺️ Map will be shown here</div>
              </div>
            </div>
          )}

          {/* Profile Tab – Modern Layout + Account Settings */}
          {activeTab === "profile" && (
            <div className="tab-content">
              <div className="profile-section">
                <button className="back-btn" onClick={() => setActiveTab("search")}>
                  ← Back
                </button>

                <div className="profile-header">
                  <div className="profile-avatar">
                    {userData.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3>{userData.name}</h3>
                    <p>{userData.email}</p>
                  </div>
                </div>

                <div className="profile-stats">
                  <div className="stat">
                    <strong>12</strong>
                    <span>Bookings</span>
                  </div>
                  <div className="stat">
                    <strong>₹240</strong>
                    <span>Spent</span>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="profile-info-grid">
                  <div className="info-item">
                    <span className="info-label">Phone</span>
                    <span className="info-value">{userData.phone || "Not set"}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Location</span>
                    <span className="info-value">{userData.location || "Not set"}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Member since</span>
                    <span className="info-value">{userData.createdAt || "2026"}</span>
                  </div>
                </div>

                {/* Notifications */}
                <div className="profile-section">
                  <h4>🔔 Notifications</h4>
                  <div className="notification-item">
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                    <span>Booking reminders</span>
                  </div>
                  <div className="notification-item">
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                    <span>Promotions & offers</span>
                  </div>
                </div>

                {/* Help & Support */}
                <div className="profile-section">
                  <h4>❓ Help & Support</h4>
                  <div className="support-item">
                    <span className="support-icon">📧</span>
                    <span>support@parkease.com</span>
                  </div>
                  <div className="support-item">
                    <span className="support-icon">📞</span>
                    <span>+91 98765 43210</span>
                  </div>
                  <div className="support-item">
                    <span className="support-icon">🕒</span>
                    <span>24/7 support available</span>
                  </div>
                </div>

                {/* Account Settings Section */}
                <div className="profile-section">
                  <h4>⚙️ Account Settings</h4>
                  <div className="settings-list">
                    <button className="settings-item" onClick={() => alert("Payment Methods")}>
                      <span>💳 Payment Methods</span>
                      <span className="chevron">›</span>
                    </button>
                    <button className="settings-item" onClick={() => alert("Notifications")}>
                      <span>🔔 Notifications</span>
                      <span className="chevron">›</span>
                    </button>
                    <button className="settings-item" onClick={() => alert("Vehicle Information")}>
                      <span>🚗 Vehicle Information</span>
                      <span className="chevron">›</span>
                    </button>
                    <button className="settings-item" onClick={() => alert("Help & Support")}>
                      <span>❓ Help & Support</span>
                      <span className="chevron">›</span>
                    </button>
                    <button className="settings-item" onClick={() => alert("Privacy Policy")}>
                      <span>🔒 Privacy Policy</span>
                      <span className="chevron">›</span>
                    </button>
                  </div>
                </div>

                <button className="profile-edit-btn" onClick={handleEditProfile}>
                  Edit Profile
                </button>
              </div>

              {/* Edit Profile Modal – Modern Form */}
              {isEditingProfile && (
                <div
                  className="booking-modal-overlay"
                  onClick={() => setIsEditingProfile(false)}
                >
                  <div
                    className="booking-modal"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="modal-header">
                      <button
                        className="modal-close"
                        onClick={() => setIsEditingProfile(false)}
                      >
                        ×
                      </button>
                      <h3>Edit Profile</h3>
                    </div>

                    <div className="booking-form">
                      <div className="form-group">
                        <label>Name</label>
                        <input
                          type="text"
                          value={editUser.name}
                          onChange={(e) =>
                            setEditUser({ ...editUser, name: e.target.value })
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>Email</label>
                        <input
                          type="email"
                          value={editUser.email}
                          onChange={(e) =>
                            setEditUser({ ...editUser, email: e.target.value })
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>Phone</label>
                        <input
                          type="text"
                          value={editUser.phone}
                          onChange={(e) =>
                            setEditUser({ ...editUser, phone: e.target.value })
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>Location</label>
                        <input
                          type="text"
                          value={editUser.location}
                          onChange={(e) =>
                            setEditUser({ ...editUser, location: e.target.value })
                          }
                        />
                      </div>

                      <button
                        className="confirm-booking-btn"
                        onClick={handleSaveProfile}
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Booking History Tab – with Active / Upcoming / Past */}
          {activeTab === "history" && (
            <div className="tab-content">
              <div className="history-section">
                <button className="back-btn" onClick={() => setActiveTab("search")}>
                  ← Back
                </button>
                <h2>📋 Booking History</h2>

                {/* Quick Stats Bar */}
                <div className="history-stats-bar">
                  <button
                    className={`stat-badge ${historyFilter === "all" ? "active" : ""}`}
                    onClick={() => setHistoryFilter("all")}
                  >
                    All: {bookings.length}
                  </button>
                  <button
                    className={`stat-badge active ${historyFilter === "active" ? "active" : ""}`}
                    onClick={() => setHistoryFilter("active")}
                  >
                    Active: {bookings.filter((b) => b.status === "active").length}
                  </button>
                  <button
                    className={`stat-badge upcoming ${historyFilter === "upcoming" ? "active" : ""}`}
                    onClick={() => setHistoryFilter("upcoming")}
                  >
                    Upcoming: {bookings.filter((b) => b.status === "upcoming").length}
                  </button>
                  <button
                    className={`stat-badge past ${historyFilter === "past" ? "active" : ""}`}
                    onClick={() => setHistoryFilter("past")}
                  >
                    Past: {bookings.filter((b) => ["completed", "cancelled"].includes(b.status)).length}
                  </button>
                </div>

                <div className="history-list">
                  {bookings
                    .filter((booking) => {
                      if (historyFilter === "all") return true;
                      if (historyFilter === "active") return booking.status === "active";
                      if (historyFilter === "upcoming") return booking.status === "upcoming";
                      if (historyFilter === "past")
                        return ["completed", "cancelled"].includes(booking.status);
                      return true;
                    })
                    .map((booking) => (
                      <div key={booking.id} className="history-item">
                        <div>
                          <h4>{booking.slotName}</h4>
                          <p>
                            <span className="location-icon">📍</span> {booking.location || "Hyderabad"}
                          </p>
                          <p>
                            {booking.date} | {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
                          </p>
                          <p>
                            <span className="vehicle-icon">
                              {booking.vehicleType === "bike" ? "🏍️" :
                               booking.vehicleType === "bus" ? "🚌" :
                               booking.vehicleType === "truck" ? "🚚" : "🚗"}
                            </span> {booking.vehicleType?.toUpperCase()}
                          </p>
                          <p>
                            Duration: {booking.duration}h | ₹{booking.amount}
                          </p>
                        </div>
                        <div className="history-actions">
                          <span className={`status ${booking.status || "completed"}`}>
                            {booking.status?.toUpperCase() || "COMPLETED"}
                          </span>

                          {canCancel(booking) && (
                            <button
                              className="history-btn cancel-btn"
                              onClick={() => handleCancel(booking)}
                            >
                              ❌ Cancel
                            </button>
                          )}

                          {canBookAgain(booking) && (
                            <button
                              className="history-btn book-again-btn"
                              onClick={() => handleBookAgain(booking)}
                            >
                              🔄 Book Again
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;
