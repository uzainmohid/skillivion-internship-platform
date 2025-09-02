// import { useEffect, useState } from "react";

// const Admin = () => {
//   const [applications, setApplications] = useState([]);

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("studentApplications")) || [];
//     setApplications(data);
//   }, []);

//   const approveApplication = (index) => {
//     const updatedApps = [...applications];
//     updatedApps[index].status = "Approved";
//     setApplications(updatedApps);
//     localStorage.setItem("studentApplications", JSON.stringify(updatedApps));
//   };

//   const rejectApplication = (index) => {
//     const updatedApps = [...applications];
//     updatedApps[index].status = "Rejected";
//     setApplications(updatedApps);
//     localStorage.setItem("studentApplications", JSON.stringify(updatedApps));
//   };

//   return (
//     <section className="p-10 bg-gray-50 min-h-screen">
//       <h2 className="text-3xl font-bold text-purple-700 mb-6">Admin Panel</h2>
//       <p className="text-gray-600 mb-6">Approve student projects and monitor internship records.</p>

//       {applications.length === 0 ? (
//         <p>No student applications found.</p>
//       ) : (
//         <div className="space-y-4">
//           {applications.map((app, idx) => (
//             <div key={idx} className="bg-white p-4 rounded shadow flex justify-between items-center">
//               <div>
//                 <p><strong>{app.name}</strong> applied for <strong>{app.domain}</strong></p>
//                 <p>Status: <span className={`font-semibold ${app.status === "Approved" ? "text-green-600" : app.status === "Rejected" ? "text-red-600" : "text-yellow-600"}`}>{app.status}</span></p>
//               </div>
//               <div className="space-x-2">
//                 {app.status === "Submitted" && (
//                   <>
//                     <button onClick={() => approveApplication(idx)} className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition">Approve</button>
//                     <button onClick={() => rejectApplication(idx)} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition">Reject</button>
//                   </>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// };

// export default Admin;

import React, { useState, useEffect } from "react";

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [applications, setApplications] = useState([]);

  // Load student applications on successful login
  useEffect(() => {
    if (isLoggedIn) {
      const data = JSON.parse(localStorage.getItem("studentApplications")) || [];
      setApplications(data);
    }
  }, [isLoggedIn]);

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple validation for admin credentials
    if (username === "skillivionadmin" && password === "founder") {
      setIsLoggedIn(true);
      setError("");
      setUsername("");
      setPassword("");
    } else {
      setError("Invalid username or password.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setApplications([]);
  };

  const approveApplication = (index) => {
    const updatedApps = [...applications];
    updatedApps[index].status = "Approved";
    setApplications(updatedApps);
    localStorage.setItem("studentApplications", JSON.stringify(updatedApps));
  };

  const rejectApplication = (index) => {
    const updatedApps = [...applications];
    updatedApps[index].status = "Rejected";
    setApplications(updatedApps);
    localStorage.setItem("studentApplications", JSON.stringify(updatedApps));
  };

  if (!isLoggedIn) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-lg shadow-md max-w-md w-full"
        >
          <h2 className="text-2xl font-bold mb-6 text-purple-700 text-center">
            Admin Login
          </h2>
          {error && (
            <p className="mb-4 text-red-600 font-semibold text-center">{error}</p>
          )}
          <label className="block mb-2 font-semibold text-gray-700">Username</label>
          <input
            type="text"
            className="w-full p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-600"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            autoComplete="off"
          />
          <label className="block mb-2 font-semibold text-gray-700">Password</label>
          <input
            type="password"
            className="w-full p-2 mb-6 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-600"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            autoComplete="off"
          />
          <button
            type="submit"
            className="w-full bg-purple-700 text-white py-2 rounded hover:bg-purple-800 transition font-semibold"
          >
            Login
          </button>
        </form>
      </section>
    );
  }

  // Admin Dashboard UI
  return (
    <section className="min-h-screen p-10 bg-gray-50">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-purple-700">Admin Panel</h2>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
      <p className="text-gray-600 mb-6">
        Approve or reject student project applications below.
      </p>

      {applications.length === 0 ? (
        <p className="text-gray-700">No student applications found.</p>
      ) : (
        <div className="space-y-4 max-w-4xl mx-auto">
          {applications.map((app, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-lg shadow flex flex-col md:flex-row md:justify-between md:items-center"
            >
              <div>
                <p className="text-lg font-semibold text-gray-800">
                  {app.name} applied for <span className="text-purple-700">{app.domain}</span>
                </p>
                <p className="text-sm text-gray-600">
                  Age: {app.age} | Year: {app.year} | College: {app.college}
                </p>
                <p className="mt-1">
                  Status:{" "}
                  <span
                    className={`font-semibold ${
                      app.status === "Approved"
                        ? "text-green-600"
                        : app.status === "Rejected"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {app.status}
                  </span>
                </p>
              </div>
              <div className="mt-4 md:mt-0 flex space-x-3">
                {app.status === "Submitted" && (
                  <>
                    <button
                      onClick={() => approveApplication(idx)}
                      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => rejectApplication(idx)}
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                    >
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Admin;

