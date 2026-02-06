// src/utils/mockData.js

export const mockBookings = [
  {
    id: 1,
    slotName: "Hyderabad Central Mall",
    location: "Hyderabad Central Mall, Gachibowli",
    date: "2026-02-06",
    startTime: "09:00",
    endTime: "11:00",
    duration: 2,
    amount: 50,
    status: "upcoming",
    paymentMethod: "UPI",
    vehicleType: "Car",
  },
  {
    id: 2,
    slotName: "Hitech City Metro",
    location: "Hitech City Metro Parking",
    date: "2026-02-05",
    startTime: "14:00",
    endTime: "16:00",
    duration: 2,
    amount: 40,
    status: "completed",
    paymentMethod: "Card",
    vehicleType: "Bike",
  },
];

export const mockUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "user",
  },
  {
    id: 2,
    name: "Admin User",
    email: "admin@example.com",
    role: "admin",
  },
];

export const mockProviders = [
  {
    id: 1,
    name: "Hyderabad Central Mall Parking",
    location: "Hyderabad Central Mall, Gachibowli",
    slots: 50,
    rating: 4.7,
  },
  {
    id: 2,
    name: "Hitech City Metro Parking",
    location: "Hitech City Metro",
    slots: 80,
    rating: 4.5,
  },
];
