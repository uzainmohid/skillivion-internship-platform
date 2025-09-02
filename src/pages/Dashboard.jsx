// const Dashboard = () => {
//   return (
//     <section className="p-10 bg-white">
//       <h2 className="text-3xl font-bold text-blue-700 mb-6">Your Internship Dashboard</h2>
//       <p className="text-gray-600 mb-4">Track your ongoing internships, submit projects, and download certificates.</p>
//       <div className="bg-gray-100 p-6 rounded-lg shadow-inner">
//         <p className="text-gray-700">🎓 No active internships yet. Apply from Domain page to get started!</p>
//       </div>
//     </section>
//   );
// };
// export default Dashboard;

// import { useEffect, useState } from "react";
// import { BadgeCheck, BookOpenCheck, UserCircle, School, CalendarCheck } from "lucide-react";
// import { motion } from "framer-motion";

// const Dashboard = () => {
//   const [applications, setApplications] = useState([]);

//   useEffect(() => {
//     const storedApplications = JSON.parse(localStorage.getItem("studentApplications")) || [];
//     setApplications(storedApplications);
//   }, []);

//   return (
//     <section className="p-10 bg-gradient-to-br from-white via-gray-50 to-blue-50 min-h-screen">
//       <h2 className="text-4xl font-bold text-blue-800 mb-4">🎓 Internship Dashboard</h2>
//       <p className="text-gray-600 mb-6 text-lg">Track your applied internships, view status, and manage your applications.</p>

//       {applications.length === 0 ? (
//         <div className="bg-white border border-blue-200 p-6 rounded-xl shadow-md">
//           <p className="text-gray-700">🚀 No active internships yet. Apply from the <span className="font-semibold text-blue-600">Domain</span> page to get started!</p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {applications.map((app, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: idx * 0.1 }}
//             >
//               <div className="bg-white shadow-lg border border-blue-100 hover:shadow-xl transition-shadow duration-300 rounded-xl">
//                 <div className="p-6">
//                   <h3 className="text-2xl font-semibold text-blue-700 mb-3 flex items-center gap-2">
//                     <BookOpenCheck className="w-5 h-5 text-blue-500" /> {app.domain}
//                   </h3>
//                   <div className="text-sm text-gray-600 space-y-1">
//                     <p className="flex items-center gap-2">
//                       <UserCircle className="w-4 h-4 text-gray-500" /> <span className="font-medium">Name:</span> {app.name}
//                     </p>
//                     <p className="flex items-center gap-2">
//                       <CalendarCheck className="w-4 h-4 text-gray-500" /> <span className="font-medium">Age:</span> {app.age}
//                     </p>
//                     <p className="flex items-center gap-2">
//                       <School className="w-4 h-4 text-gray-500" /> <span className="font-medium">Year:</span> {app.year}
//                     </p>
//                     <p className="flex items-center gap-2">
//                       <School className="w-4 h-4 text-gray-500" /> <span className="font-medium">College:</span> {app.college}
//                     </p>
//                   </div>
//                   <div className="mt-4 flex items-center gap-2">
//                     <BadgeCheck className="text-green-500 w-5 h-5" />
//                     <span className="text-green-600 font-medium">Application Status: Submitted</span>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// };

// export default Dashboard;

// import { useEffect, useState } from "react";
// import { BadgeCheck, BookOpenCheck, UserCircle, School, CalendarCheck } from "lucide-react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";

// // Helper function to save to localStorage
// const saveApplicationsToStorage = (applications) => {
//   localStorage.setItem("studentApplications", JSON.stringify(applications));
// };

// // Domains component where students apply for internships
// export const Domains = () => {
//   const navigate = useNavigate();

//   // Domain list
//   const domains = [
//     { name: "Web Development" },
//     { name: "Data Science" },
//     { name: "AI & ML" },
//     { name: "Cybersecurity" },
//     { name: "Mobile App Dev" },
//     { name: "UI/UX Design" },
//     { name: "Cloud Computing" },
//     { name: "Blockchain" },
//   ];

//   const [selectedDomain, setSelectedDomain] = useState(null);
//   const [showForm, setShowForm] = useState(false);

//   // Form state
//   const [formData, setFormData] = useState({
//     name: "",
//     age: "",
//     year: "",
//     college: "",
//   });

//   // Handle input changes
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Open form modal for a domain
//   const handleApplyClick = (domain) => {
//     setSelectedDomain(domain);
//     setShowForm(true);
//   };

//   // Submit form data
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Basic validation
//     if (!formData.name || !formData.age || !formData.year || !formData.college) {
//       alert("Please fill all fields");
//       return;
//     }

//     // Get existing applications from localStorage
//     const storedApplications = localStorage.getItem("studentApplications");
//     let applications = [];
//     if (storedApplications) {
//       try {
//         applications = JSON.parse(storedApplications);
//         if (!Array.isArray(applications)) {
//           applications = [];
//         }
//       } catch {
//         applications = [];
//       }
//     }

//     // New application object
//     const newApplication = {
//       domain: selectedDomain.name,
//       ...formData,
//       status: "Submitted",
//     };

//     // Save new application
//     applications.push(newApplication);
//     saveApplicationsToStorage(applications);

//     // Reset form and close modal
//     setFormData({ name: "", age: "", year: "", college: "" });
//     setShowForm(false);

//     // Navigate to Dashboard
//     navigate("/dashboard");
//   };

//   return (
//     <section className="p-10 bg-gradient-to-br from-white via-gray-50 to-blue-50 min-h-screen">
//       <h2 className="text-4xl font-bold text-blue-800 mb-6 text-center">
//         Domain Specializations
//       </h2>
//       <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
//         {domains.map((domain) => (
//           <motion.div
//             key={domain.name}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.4 }}
//             className="bg-white rounded-xl shadow-lg p-6 border border-blue-100 hover:shadow-2xl hover:border-blue-400 transition cursor-pointer"
//           >
//             <h3 className="text-2xl font-semibold text-blue-700 mb-3">
//               {domain.name}
//             </h3>
//             <p className="text-gray-700 mb-4">
//               Explore real-world projects and mentorship in {domain.name}.
//             </p>
//             <button
//               onClick={() => handleApplyClick(domain)}
//               className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-lg font-semibold transition"
//             >
//               Apply Now
//             </button>
//           </motion.div>
//         ))}
//       </div>

//       {/* Modal Form for application */}
//       {showForm && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <motion.div
//             initial={{ scale: 0.8, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             exit={{ scale: 0.8, opacity: 0 }}
//             className="bg-white dark:bg-blue-950 rounded-xl shadow-lg p-8 max-w-md w-full mx-4"
//           >
//             <h3 className="text-xl font-bold text-blue-700 mb-4">
//               Apply for {selectedDomain?.name}
//             </h3>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div>
//                 <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 font-medium">
//                   Full Name
//                 </label>
//                 <input
//                   type="text"
//                   id="name"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
//                   required
//                 />
//               </div>

//               <div>
//                 <label htmlFor="age" className="block text-gray-700 dark:text-gray-300 font-medium">
//                   Age
//                 </label>
//                 <input
//                   type="number"
//                   id="age"
//                   name="age"
//                   value={formData.age}
//                   onChange={handleChange}
//                   className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
//                   min="15"
//                   max="60"
//                   required
//                 />
//               </div>

//               <div>
//                 <label htmlFor="year" className="block text-gray-700 dark:text-gray-300 font-medium">
//                   Pursuing Year
//                 </label>
//                 <input
//                   type="text"
//                   id="year"
//                   name="year"
//                   value={formData.year}
//                   onChange={handleChange}
//                   className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
//                   placeholder="e.g., 2nd Year"
//                   required
//                 />
//               </div>

//               <div>
//                 <label htmlFor="college" className="block text-gray-700 dark:text-gray-300 font-medium">
//                   College Name
//                 </label>
//                 <input
//                   type="text"
//                   id="college"
//                   name="college"
//                   value={formData.college}
//                   onChange={handleChange}
//                   className="w-full mt-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
//                   required
//                 />
//               </div>

//               <div className="flex justify-end gap-3 mt-6">
//                 <button
//                   type="button"
//                   onClick={() => setShowForm(false)}
//                   className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-6 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-md font-semibold"
//                 >
//                   Submit
//                 </button>
//               </div>
//             </form>
//           </motion.div>
//         </div>
//       )}
//     </section>
//   );
// };

// // Dashboard page shows applied internships
// export const Dashboard = () => {
//   const [applications, setApplications] = useState([]);

//   useEffect(() => {
//     const storedApplications = localStorage.getItem("studentApplications");
//     if (storedApplications) {
//       try {
//         const parsed = JSON.parse(storedApplications);
//         if (Array.isArray(parsed)) {
//           setApplications(parsed);
//         } else {
//           console.error("Stored applications is not an array.");
//         }
//       } catch (err) {
//         console.error("Failed to parse applications from localStorage:", err);
//       }
//     }
//   }, []);

//   return (
//     <section className="p-10 bg-gradient-to-br from-white via-gray-50 to-blue-50 min-h-screen">
//       <h2 className="text-4xl font-bold text-blue-800 mb-4">
//         🎓 Internship Dashboard
//       </h2>
//       <p className="text-gray-600 mb-6 text-lg">
//         Track your applied internships, view status, and manage your applications.
//       </p>

//       {applications.length === 0 ? (
//         <div className="bg-white border border-blue-200 p-6 rounded-xl shadow-md">
//           <p className="text-gray-700">
//             🚀 No active internships yet. Apply from the <span className="font-semibold text-blue-600">Domain</span> page to get started!
//           </p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {applications.map((app, idx) => (
//             <motion.div
//               key={`${app.name}-${idx}`}
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: idx * 0.1 }}
//             >
//               <div className="bg-white shadow-lg border border-blue-100 hover:shadow-xl transition-shadow duration-300 rounded-xl">
//                 <div className="p-6">
//                   <h3 className="text-2xl font-semibold text-blue-700 mb-3 flex items-center gap-2">
//                     <BookOpenCheck className="w-5 h-5 text-blue-500" /> {app.domain || "N/A"}
//                   </h3>
//                   <div className="text-sm text-gray-600 space-y-1">
//                     <p className="flex items-center gap-2">
//                       <UserCircle className="w-4 h-4 text-gray-500" />
//                       <span className="font-medium">Name:</span> {app.name || "N/A"}
//                     </p>
//                     <p className="flex items-center gap-2">
//                       <CalendarCheck className="w-4 h-4 text-gray-500" />
//                       <span className="font-medium">Age:</span> {app.age || "N/A"}
//                     </p>
//                     <p className="flex items-center gap-2">
//                       <School className="w-4 h-4 text-gray-500" />
//                       <span className="font-medium">Year:</span> {app.year || "N/A"}
//                     </p>
//                     <p className="flex items-center gap-2">
//                       <School className="w-4 h-4 text-gray-500" />
//                       <span className="font-medium">College:</span> {app.college || "N/A"}
//                     </p>
//                   </div>
//                   <div className="mt-4 flex items-center gap-2">
//                     <BadgeCheck className="text-green-500 w-5 h-5" />
//                     <span className="text-green-600 font-medium">
//                       Application Status: {app.status || "Submitted"}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// };

// export default Dashboard;

// import { useEffect, useState } from "react";
// import {
//   Code2,
//   Brain,
//   ShieldCheck,
//   Smartphone,
//   Palette,
//   DatabaseZap,
//   Apple,
//   Building2,
// } from "lucide-react";

// const iconMap = {
//   "Web Development": <Code2 className="w-6 h-6 text-blue-600" />,
//   "Data Science": <DatabaseZap className="w-6 h-6 text-green-600" />,
//   "AI & ML": <Brain className="w-6 h-6 text-purple-600" />,
//   Cybersecurity: <ShieldCheck className="w-6 h-6 text-red-500" />,
//   "Mobile App Development": <Smartphone className="w-6 h-6 text-yellow-500" />,
//   "UI/UX Design": <Palette className="w-6 h-6 text-pink-500" />,
//   "Apple Tech": <Apple className="w-6 h-6 text-gray-800" />,
//   "Enterprise Solutions": <Building2 className="w-6 h-6 text-indigo-600" />,
// };

// const Dashboard = () => {
//   const [applications, setApplications] = useState([]);

//   useEffect(() => {
//     const stored = localStorage.getItem("studentApplications");
//     if (stored) {
//       try {
//         const parsed = JSON.parse(stored);
//         if (Array.isArray(parsed)) {
//           setApplications(parsed);
//         }
//       } catch (e) {
//         console.error("Failed to parse stored applications:", e);
//       }
//     }
//   }, []);

//   return (
//     <section className="p-10 bg-gradient-to-br from-white via-gray-50 to-blue-50 min-h-screen max-w-6xl mx-auto">
//       <h2 className="text-4xl font-bold text-blue-800 mb-6">🎓 Internship Dashboard</h2>
//       <p className="text-gray-600 mb-8 text-lg">
//         Track your applied internships, view status, and manage your applications.
//       </p>

//       {applications.length === 0 ? (
//         <div className="bg-white border border-blue-200 p-6 rounded-xl shadow-md">
//           <p className="text-gray-700">
//             🚀 No active internships yet. Apply from the{" "}
//             <span className="font-semibold text-blue-600">Domain</span> page to get started!
//           </p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {applications.map((app, idx) => (
//             <div
//               key={idx}
//               className="bg-white shadow-lg border border-blue-100 hover:shadow-xl transition-shadow duration-300 rounded-xl p-6"
//             >
//               <div className="flex items-center gap-3 mb-3">
//                 {iconMap[app.domain] || <Code2 className="w-6 h-6 text-gray-600" />}
//                 <h3 className="text-2xl font-semibold text-blue-700">{app.domain}</h3>
//               </div>
//               <p className="text-gray-700 mb-2 font-semibold">{app.description}</p>
//               <div className="text-sm text-gray-600 space-y-1 mb-4">
//                 <p>
//                   <span className="font-medium">Name:</span> {app.name}
//                 </p>
//                 <p>
//                   <span className="font-medium">Age:</span> {app.age}
//                 </p>
//                 <p>
//                   <span className="font-medium">Year:</span> {app.year}
//                 </p>
//                 <p>
//                   <span className="font-medium">College:</span> {app.college}
//                 </p>
//               </div>
//               <div className="text-green-600 font-semibold flex items-center gap-2">
//                 ✅ <span>Application Status:</span> <span>{app.status || "Submitted"}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// };

// export default Dashboard;

// src/pages/Dashboard.jsx

// import React, { useEffect, useState } from "react";
// import { BadgeCheck, BookOpenCheck, UserCircle, School, CalendarCheck, Rocket, Code2, Smartphone, Paintbrush, Apple, Building2 } from "lucide-react";
// import { motion } from "framer-motion";

// const projectData = {
//   "Data Science": [
//     { name: "Data Cleaning with Pandas", status: "Pending", deadline: "2025-08-10" },
//     { name: "Exploratory Data Analysis", status: "Pending", deadline: "2025-08-17" },
//     { name: "Machine Learning Mini Project", status: "Pending", deadline: "2025-08-25" }
//   ],
//   "Web Development": [
//     { name: "Responsive Portfolio Website", status: "Pending", deadline: "2025-08-12" },
//     { name: "Blog using React and Firebase", status: "Pending", deadline: "2025-08-20" },
//     { name: "Mini E-Commerce Project", status: "Pending", deadline: "2025-08-28" }
//   ],
//   "Mobile App Development": [
//     { name: "Basic React Native App", status: "Pending", deadline: "2025-08-11" },
//     { name: "Login + API Integration", status: "Pending", deadline: "2025-08-18" },
//     { name: "Full Stack App with Firebase", status: "Pending", deadline: "2025-08-27" }
//   ],
//   "UI/UX Design": [
//     { name: "Redesign a Landing Page", status: "Pending", deadline: "2025-08-09" },
//     { name: "Figma Prototype for a Mobile App", status: "Pending", deadline: "2025-08-15" },
//     { name: "Create UI Kit Components", status: "Pending", deadline: "2025-08-23" }
//   ],
//   "Apple Tech": [
//     { name: "Swift Basics App", status: "Pending", deadline: "2025-08-13" },
//     { name: "iOS Weather App", status: "Pending", deadline: "2025-08-21" },
//     { name: "MapKit Project", status: "Pending", deadline: "2025-08-29" }
//   ],
//   "Enterprise Solutions": [
//     { name: "ERP System Wireframe", status: "Pending", deadline: "2025-08-14" },
//     { name: "Microservices Architecture Research", status: "Pending", deadline: "2025-08-22" },
//     { name: "Enterprise Dashboard Design", status: "Pending", deadline: "2025-08-30" }
//   ]
// };

// const domainIcons = {
//   "Data Science": <School className="text-blue-600" />,
//   "Web Development": <Code2 className="text-green-600" />,
//   "Mobile App Development": <Smartphone className="text-purple-600" />,
//   "UI/UX Design": <Paintbrush className="text-pink-600" />,
//   "Apple Tech": <Apple className="text-gray-800" />,
//   "Enterprise Solutions": <Building2 className="text-yellow-600" />
// };

// export default function InternshipDashboard() {
//   const [applications, setApplications] = useState([]);

//   useEffect(() => {
//     const stored = localStorage.getItem("studentApplications");
//     if (stored) {
//       setApplications(JSON.parse(stored));
//     }
//   }, []);

//   return (
//     <div className="p-6 max-w-7xl mx-auto">
//       <h1 className="text-3xl font-bold mb-6 text-center">Internship Dashboard</h1>

//       {applications.length === 0 ? (
//         <p className="text-center text-gray-500">No internship applications found.</p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {applications.map((app, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.2 }}
//               className="rounded-xl shadow-lg border p-6 bg-white space-y-4"
//             >
//               <div className="flex items-center gap-4">
//                 {domainIcons[app.domain]}
//                 <div>
//                   <h2 className="text-xl font-semibold">{app.domain}</h2>
//                   <p className="text-sm text-gray-600">Status: <span className="font-medium text-green-600">Applied</span></p>
//                 </div>
//               </div>

//               <div className="mt-4">
//                 <h3 className="font-semibold text-lg mb-2">Assigned Projects</h3>
//                 <ul className="space-y-2">
//                   {projectData[app.domain]?.map((project, idx) => (
//                     <li key={idx} className="bg-gray-50 p-3 rounded-md flex items-center justify-between">
//                       <span>{project.name}</span>
//                       <div className="flex items-center gap-2">
//                         <span className={`text-xs px-2 py-1 rounded-full ${project.status === "Completed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
//                           {project.status === "Completed" ? "✅ Completed" : "⏳ Pending"}
//                         </span>
//                         <span className="text-sm text-gray-400">Due: {project.deadline}</span>
//                       </div>
//                     </li>
//                   )) || <p>No projects assigned</p>}
//                 </ul>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// Dashboard.jsx
// import React, { useEffect, useState } from "react";
// import {
//   BadgeCheck,
//   BookOpenCheck,
//   UserCircle,
//   School,
//   CalendarCheck,
//   Rocket,
//   ClipboardList,
//   Clock
// } from "lucide-react";
// import { motion } from "framer-motion";

// const domainProjects = {
//   "Data Science": [
//     { title: "EDA on Titanic Dataset", status: "⏳ Pending", deadline: "2025-08-20" },
//     { title: "ML Model for Housing Price", status: "⏳ Pending", deadline: "2025-09-01" },
//   ],
//   "Web Development": [
//     { title: "Portfolio Website", status: "✅ Completed", deadline: "2025-08-15" },
//     { title: "Blog CMS", status: "⏳ Pending", deadline: "2025-08-30" },
//   ],
//   "Mobile App Development": [
//     { title: "ToDo App in React Native", status: "⏳ Pending", deadline: "2025-08-25" },
//     { title: "Fitness Tracker App", status: "⏳ Pending", deadline: "2025-09-05" },
//   ],
//   "UI/UX Design": [
//     { title: "Redesign E-Commerce App UI", status: "⏳ Pending", deadline: "2025-08-18" },
//     { title: "User Flow Wireframe", status: "⏳ Pending", deadline: "2025-08-28" },
//   ],
//   "Apple Tech": [
//     { title: "Swift Basics Project", status: "⏳ Pending", deadline: "2025-08-22" },
//     { title: "iOS Weather App", status: "⏳ Pending", deadline: "2025-09-03" },
//   ],
//   "Enterprise Solutions": [
//     { title: "ERP Dashboard UI", status: "⏳ Pending", deadline: "2025-08-27" },
//     { title: "CRM Backend Design", status: "⏳ Pending", deadline: "2025-09-10" },
//   ]
// };

// const Dashboard = () => {
//   const [studentData, setStudentData] = useState(null);

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("studentData"));
//     if (data) {
//       setStudentData(data);
//     }
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 p-8">
//       <motion.h1
//         className="text-4xl font-extrabold text-center text-blue-900 mb-10"
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//       >
//         Internship Dashboard
//       </motion.h1>

//       {!studentData ? (
//         <div className="text-center text-gray-700 text-lg">No data available. Please apply for a domain.</div>
//       ) : (
//         <div className="space-y-10 max-w-5xl mx-auto">
//           <motion.div
//             className="bg-white rounded-2xl shadow-lg p-6"
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//           >
//             <h2 className="text-2xl font-semibold text-blue-800 flex items-center gap-2 mb-4">
//               <UserCircle className="w-6 h-6" /> Student Info
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-700">
//               <div><strong>Name:</strong> {studentData.name}</div>
//               <div><strong>Email:</strong> {studentData.email}</div>
//               <div><strong>Department:</strong> {studentData.department}</div>
//               <div><strong>Applied Domain:</strong> {studentData.domain}</div>
//               <div><strong>Status:</strong> <span className="text-green-600">✅ Applied Successfully</span></div>
//             </div>
//           </motion.div>

//           <motion.div
//             className="bg-white rounded-2xl shadow-lg p-6"
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.1 }}
//           >
//             <h2 className="text-2xl font-semibold text-blue-800 flex items-center gap-2 mb-4">
//               <ClipboardList className="w-6 h-6" /> Projects for {studentData.domain}
//             </h2>
//             {domainProjects[studentData.domain] ? (
//               <ul className="space-y-4">
//                 {domainProjects[studentData.domain].map((project, index) => (
//                   <li key={index} className="bg-gray-50 hover:bg-blue-50 border border-gray-200 rounded-lg p-4 transition-all">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <h3 className="text-lg font-medium text-gray-800">{project.title}</h3>
//                         <p className="text-sm text-gray-500 flex items-center gap-1">
//                           <Clock className="w-4 h-4" /> Deadline: {project.deadline}
//                         </p>
//                       </div>
//                       <span className={
//                         project.status === "✅ Completed"
//                           ? "text-green-600 font-semibold"
//                           : "text-yellow-600 font-semibold"
//                       }>
//                         {project.status}
//                       </span>
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             ) : (
//               <p className="text-gray-600">No projects assigned for this domain yet.</p>
//             )}
//           </motion.div>

//           <motion.div
//             className="bg-white rounded-2xl shadow-lg p-6"
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.2 }}
//           >
//             <h2 className="text-2xl font-semibold text-blue-800 flex items-center gap-2 mb-4">
//               <Rocket className="w-6 h-6" /> Upcoming Tasks
//             </h2>
//             <ul className="list-disc pl-5 text-gray-700 space-y-2">
//               <li>Complete and submit at least one project by the first deadline.</li>
//               <li>Attend the weekly mentorship session.</li>
//               <li>Update your progress on the domain portal.</li>
//             </ul>
//           </motion.div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Dashboard;

// Dashboard.jsx
import React, { useEffect, useState } from "react";
import {
  BadgeCheck,
  BookOpenCheck,
  UserCircle,
  School,
  CalendarCheck,
  ClipboardList,
  FileCheck,
  TimerReset,
} from "lucide-react";
import { motion } from "framer-motion";

const domainProjects = {
  "Data Science": [
    { title: "EDA on Titanic Dataset", status: "⏳ Pending", deadline: "2025-08-20" },
    { title: "ML Model for Housing Price", status: "⏳ Pending", deadline: "2025-09-01" },
  ],
  "Web Development": [
    { title: "Portfolio Website", status: "✅ Completed", deadline: "2025-08-15" },
    { title: "Blog CMS", status: "⏳ Pending", deadline: "2025-08-30" },
  ],
  "Mobile App Development": [
    { title: "ToDo App in React Native", status: "⏳ Pending", deadline: "2025-08-25" },
    { title: "Fitness Tracker App", status: "⏳ Pending", deadline: "2025-09-05" },
  ],
  "UI/UX Design": [
    { title: "Redesign E-Commerce App UI", status: "⏳ Pending", deadline: "2025-08-18" },
    { title: "User Flow Wireframe", status: "⏳ Pending", deadline: "2025-08-28" },
  ],
  "Apple Tech": [
    { title: "Swift Basics Project", status: "⏳ Pending", deadline: "2025-08-22" },
    { title: "iOS Weather App", status: "⏳ Pending", deadline: "2025-09-03" },
  ],
  "Enterprise Solutions": [
    { title: "ERP Dashboard UI", status: "⏳ Pending", deadline: "2025-08-27" },
    { title: "CRM Backend Design", status: "⏳ Pending", deadline: "2025-09-10" },
  ],
  "Cybersecurity": [
    { title: "Network Vulnerability Scan", status: "⏳ Pending", deadline: "2025-08-25" },
    { title: "Basic Penetration Testing", status: "⏳ Pending", deadline: "2025-09-08" },
  ],
  "AI & ML": [
    { title: "Image Classifier using CNN", status: "⏳ Pending", deadline: "2025-08-30" },
    { title: "Chatbot using NLP", status: "⏳ Pending", deadline: "2025-09-12" },
  ]
};

const Dashboard = () => {
  const [studentApplications, setStudentApplications] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("studentApplications")) || [];
    setStudentApplications(data);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-8 text-center text-blue-700">Internship Dashboard</h1>

      {studentApplications.length === 0 ? (
        <p className="text-gray-600 text-center">No data available. Please apply for a domain.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {studentApplications.map((student, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-white shadow-lg rounded-xl p-6 border border-gray-200"
            >
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-blue-700 mb-2">{student.name}</h2>
                <p><UserCircle className="inline mr-2 text-blue-500" /> <strong>Domain:</strong> {student.domain}</p>
                <p><School className="inline mr-2 text-green-600" /> <strong>College:</strong> {student.college}</p>
                <p><CalendarCheck className="inline mr-2 text-purple-600" /> <strong>Applied:</strong> {new Date(student.appliedAt).toLocaleDateString()}</p>
                <p><BadgeCheck className="inline mr-2 text-teal-600" /> <strong>Status:</strong> ✅ {student.status}</p>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Projects for {student.domain}</h3>
                <ul className="space-y-2">
                  {domainProjects[student.domain]?.map((project, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border"
                    >
                      <div>
                        <p className="font-medium text-gray-700">{project.title}</p>
                        <p className="text-sm text-gray-500">Deadline: {project.deadline}</p>
                      </div>
                      <span className={
                        project.status === "✅ Completed"
                          ? "text-green-600"
                          : "text-yellow-600"
                      }>
                        {project.status}
                      </span>
                    </li>
                  )) || <li>No projects available.</li>}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;

