// import { useState } from "react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import {
//   Code2,
//   Brain,
//   ShieldCheck,
//   Smartphone,
//   Palette,
//   DatabaseZap,
// } from "lucide-react";

// const domainData = [
//   {
//     name: "Web Development",
//     description:
//       "Build responsive websites and web apps using React, Next.js, and more.",
//     icon: <Code2 size={32} className="text-blue-600" />,
//   },
//   {
//     name: "Data Science",
//     description:
//       "Analyze real-world datasets using Python, Pandas, and visualization tools.",
//     icon: <DatabaseZap size={32} className="text-green-600" />,
//   },
//   {
//     name: "AI & ML",
//     description:
//       "Create intelligent systems with machine learning and AI models.",
//     icon: <Brain size={32} className="text-purple-600" />,
//   },
//   {
//     name: "Cybersecurity",
//     description:
//       "Learn ethical hacking, penetration testing, and secure systems.",
//     icon: <ShieldCheck size={32} className="text-red-500" />,
//   },
//   {
//     name: "Mobile App Development",
//     description:
//       "Build powerful Android/iOS apps using Flutter or React Native.",
//     icon: <Smartphone size={32} className="text-yellow-500" />,
//   },
//   {
//     name: "UI/UX Design",
//     description:
//       "Master the art of creating user-centered, elegant design experiences.",
//     icon: <Palette size={32} className="text-pink-500" />,
//   },
// ];

// const Domains = () => {
//   const [selectedDomain, setSelectedDomain] = useState(null);
//   const navigate = useNavigate();

//   const handleApply = (domain) => {
//     // Save to localStorage or send to backend
//     localStorage.setItem("selectedDomain", domain.name);
//     navigate("/dashboard");
//   };

//   return (
//     <section className="py-16 px-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
//       <h2 className="text-4xl font-bold text-center text-blue-700 dark:text-blue-400 mb-12">
//         Choose Your Specialization
//       </h2>
//       <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
//         {domainData.map((domain, index) => (
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             initial={{ opacity: 0, y: 50 }}
//             transition={{ duration: 0.4, delay: index * 0.1 }}
//             key={index}
//             className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-2xl transition-all border border-gray-200 dark:border-gray-700"
//           >
//             <div className="flex items-center gap-4 mb-4">
//               {domain.icon}
//               <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
//                 {domain.name}
//               </h3>
//             </div>
//             <p className="text-gray-600 dark:text-gray-300 mb-6">
//               {domain.description}
//             </p>
//             <button
//               onClick={() => handleApply(domain)}
//               className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition w-full text-sm font-semibold"
//             >
//               Apply Now
//             </button>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Domains;

// import { useState } from "react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";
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

// const domainData = [
//   {
//     name: "Web Development",
//     description:
//       "Build responsive websites and web apps using React, Next.js, and more.",
//     icon: <Code2 size={32} className="text-blue-600" />,
//   },
//   {
//     name: "Data Science",
//     description:
//       "Analyze real-world datasets using Python, Pandas, and visualization tools.",
//     icon: <DatabaseZap size={32} className="text-green-600" />,
//   },
//   {
//     name: "AI & ML",
//     description:
//       "Create intelligent systems with machine learning and AI models.",
//     icon: <Brain size={32} className="text-purple-600" />,
//   },
//   {
//     name: "Cybersecurity",
//     description:
//       "Learn ethical hacking, penetration testing, and secure systems.",
//     icon: <ShieldCheck size={32} className="text-red-500" />,
//   },
//   {
//     name: "Mobile App Development",
//     description:
//       "Build powerful Android/iOS apps using Flutter or React Native.",
//     icon: <Smartphone size={32} className="text-yellow-500" />,
//   },
//   {
//     name: "UI/UX Design",
//     description:
//       "Master the art of creating user-centered, elegant design experiences.",
//     icon: <Palette size={32} className="text-pink-500" />,
//   },
//   {
//     name: "Apple Tech",
//     description: "Explore app development and design in the Apple ecosystem.",
//     icon: <Apple size={32} className="text-gray-800" />,
//   },
//   {
//     name: "Enterprise Solutions",
//     description: "Work on complex systems used by large organizations.",
//     icon: <Building2 size={32} className="text-indigo-600" />,
//   },
// ];

// const Domains = () => {
//   const [selectedDomain, setSelectedDomain] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [formData, setFormData] = useState({
//     name: "",
//     age: "",
//     year: "",
//     college: "",
//   });
//   const [submitted, setSubmitted] = useState(false);
//   const navigate = useNavigate();

//   const handleApply = (domain) => {
//     setSelectedDomain(domain);
//     setShowForm(true);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Send to backend or update localStorage
//     const updatedProfile = {
//       ...formData,
//       domain: selectedDomain.name,
//     };
//     localStorage.setItem("userProfile", JSON.stringify(updatedProfile));
//     setSubmitted(true);
//     setTimeout(() => navigate("/dashboard"), 1500);
//   };

//   return (
//     <section className="py-16 px-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
//       <h2 className="text-4xl font-bold text-center text-blue-700 dark:text-blue-400 mb-12">
//         Choose Your Specialization
//       </h2>
//       <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
//         {domainData.map((domain, index) => (
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             initial={{ opacity: 0, y: 50 }}
//             transition={{ duration: 0.4, delay: index * 0.1 }}
//             key={index}
//             className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-2xl transition-all border border-gray-200 dark:border-gray-700"
//           >
//             <div className="flex items-center gap-4 mb-4">
//               {domain.icon}
//               <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
//                 {domain.name}
//               </h3>
//             </div>
//             <p className="text-gray-600 dark:text-gray-300 mb-6">
//               {domain.description}
//             </p>
//             <button
//               onClick={() => handleApply(domain)}
//               className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition w-full text-sm font-semibold"
//             >
//               Apply Now
//             </button>
//           </motion.div>
//         ))}
//       </div>

//       {showForm && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//           <motion.div
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             className="bg-white dark:bg-gray-800 p-8 rounded-lg w-full max-w-md"
//           >
//             <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
//               Apply for {selectedDomain.name}
//             </h3>
//             {submitted ? (
//               <p className="text-green-600 font-semibold text-center">Submitted Successfully! Redirecting...</p>
//             ) : (
//               <form onSubmit={handleSubmit} className="space-y-4">
//                 <input
//                   type="text"
//                   placeholder="Your Name"
//                   required
//                   className="w-full px-4 py-2 rounded border dark:bg-gray-700 dark:text-white"
//                   value={formData.name}
//                   onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                 />
//                 <input
//                   type="number"
//                   placeholder="Your Age"
//                   required
//                   className="w-full px-4 py-2 rounded border dark:bg-gray-700 dark:text-white"
//                   value={formData.age}
//                   onChange={(e) => setFormData({ ...formData, age: e.target.value })}
//                 />
//                 <input
//                   type="text"
//                   placeholder="Pursuing Year (e.g. 2nd Year)"
//                   required
//                   className="w-full px-4 py-2 rounded border dark:bg-gray-700 dark:text-white"
//                   value={formData.year}
//                   onChange={(e) => setFormData({ ...formData, year: e.target.value })}
//                 />
//                 <input
//                   type="text"
//                   placeholder="College Name"
//                   required
//                   className="w-full px-4 py-2 rounded border dark:bg-gray-700 dark:text-white"
//                   value={formData.college}
//                   onChange={(e) => setFormData({ ...formData, college: e.target.value })}
//                 />
//                 <div className="flex justify-between">
//                   <button
//                     type="button"
//                     onClick={() => setShowForm(false)}
//                     className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-700"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//                   >
//                     Submit
//                   </button>
//                 </div>
//               </form>
//             )}
//           </motion.div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default Domains;

import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Code2,
  Brain,
  ShieldCheck,
  Smartphone,
  Palette,
  DatabaseZap,
  Apple,
  Building2,
} from "lucide-react";

const domainData = [
  {
    name: "Web Development",
    description:
      "Build responsive websites and web apps using React, Next.js, and more.",
    icon: <Code2 size={32} className="text-blue-600" />,
  },
  {
    name: "Data Science",
    description:
      "Analyze real-world datasets using Python, Pandas, and visualization tools.",
    icon: <DatabaseZap size={32} className="text-green-600" />,
  },
  {
    name: "AI & ML",
    description:
      "Create intelligent systems with machine learning and AI models.",
    icon: <Brain size={32} className="text-purple-600" />,
  },
  {
    name: "Cybersecurity",
    description:
      "Learn ethical hacking, penetration testing, and secure systems.",
    icon: <ShieldCheck size={32} className="text-red-500" />,
  },
  {
    name: "Mobile App Development",
    description:
      "Build powerful Android/iOS apps using Flutter or React Native.",
    icon: <Smartphone size={32} className="text-yellow-500" />,
  },
  {
    name: "UI/UX Design",
    description:
      "Master the art of creating user-centered, elegant design experiences.",
    icon: <Palette size={32} className="text-pink-500" />,
  },
  {
    name: "Apple Tech",
    description: "Explore app development and design in the Apple ecosystem.",
    icon: <Apple size={32} className="text-gray-800" />,
  },
  {
    name: "Enterprise Solutions",
    description: "Work on complex systems used by large organizations.",
    icon: <Building2 size={32} className="text-indigo-600" />,
  },
];

const Domains = () => {
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    year: "",
    college: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleApply = (domain) => {
    setSelectedDomain(domain);
    setShowForm(true);
    setFormData({ name: "", age: "", year: "", college: "" });
    setSubmitted(false);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, age, year, college } = formData;

    // Simple validation
    if (!name.trim() || !age.trim() || !year.trim() || !college.trim()) {
      setError("Please fill all the fields.");
      return;
    }

    // Get existing applications array from localStorage or empty array
    const existingApplications = JSON.parse(localStorage.getItem("studentApplications")) || [];

    // Check duplicate application for same name + domain
    const duplicate = existingApplications.find(
      (app) => app.name === name && app.domain === selectedDomain.name
    );

    if (duplicate) {
      setError("You have already applied for this domain.");
      return;
    }

    // New application object
    const newApplication = {
      domain: selectedDomain.name,
      description: selectedDomain.description,
      iconName: selectedDomain.name, // We'll handle icon by name in Dashboard
      ...formData,
      status: "Submitted",
      appliedAt: new Date().toISOString(),
    };

    // Save updated list back to localStorage
    localStorage.setItem(
      "studentApplications",
      JSON.stringify([...existingApplications, newApplication])
    );

    setSubmitted(true);

    setTimeout(() => {
      setShowForm(false);
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <section className="py-16 px-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <h2 className="text-4xl font-bold text-center text-blue-700 dark:text-blue-400 mb-12">
        Choose Your Specialization
      </h2>
      <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
        {domainData.map((domain, index) => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            key={index}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-2xl transition-all border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-4 mb-4">
              {domain.icon}
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                {domain.name}
              </h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              {domain.description}
            </p>
            <button
              onClick={() => handleApply(domain)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition w-full text-sm font-semibold"
            >
              Apply Now
            </button>
          </motion.div>
        ))}
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 p-8 rounded-lg w-full max-w-md"
          >
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
              Apply for {selectedDomain.name}
            </h3>
            {submitted ? (
              <p className="text-green-600 font-semibold text-center">
                Submitted Successfully! Redirecting...
              </p>
            ) : (
              <>
                {error && (
                  <p className="text-red-600 mb-3 font-semibold text-center">{error}</p>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-2 rounded border dark:bg-gray-700 dark:text-white"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                  <input
                    type="number"
                    placeholder="Your Age"
                    required
                    className="w-full px-4 py-2 rounded border dark:bg-gray-700 dark:text-white"
                    value={formData.age}
                    onChange={(e) =>
                      setFormData({ ...formData, age: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Pursuing Year (e.g. 2nd Year)"
                    required
                    className="w-full px-4 py-2 rounded border dark:bg-gray-700 dark:text-white"
                    value={formData.year}
                    onChange={(e) =>
                      setFormData({ ...formData, year: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="College Name"
                    required
                    className="w-full px-4 py-2 rounded border dark:bg-gray-700 dark:text-white"
                    value={formData.college}
                    onChange={(e) =>
                      setFormData({ ...formData, college: e.target.value })
                    }
                  />
                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-700"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Submit
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default Domains;
