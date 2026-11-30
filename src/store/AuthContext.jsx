"use client";

import React, { createContext, useContext, useState } from "react";

// Current user profile states for switching between passenger and railway inspector
const DEFAULT_PASSENGER = {
  id: "USR-PASS-99",
  name: "Rajesh Kannan",
  stationOrSeat: "PNR 2458913072 / Coach C4-32",
  role: "PASSENGER",
};

const DEFAULT_OFFICER = {
  id: "USR-OFFICER-07",
  name: "Dr. A. K. Sharma (Joint Director, Rail Hygiene)",
  badgeId: "IRCTC-FSO-NORTH-049",
  stationOrSeat: "Northern Railway HQ, Baroda House, New Delhi",
  role: "RAILWAY_OFFICER",
};

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(DEFAULT_PASSENGER);

  const switchRole = (newRole) => {
    if (newRole === "RAILWAY_OFFICER") {
      setCurrentUser(DEFAULT_OFFICER);
    } else {
      setCurrentUser(DEFAULT_PASSENGER);
    }
  };

  const isOfficer = currentUser.role === "RAILWAY_OFFICER";
  const isPassenger = currentUser.role === "PASSENGER";

  return (
    <AuthContext.Provider value={{ currentUser, switchRole, isOfficer, isPassenger }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
