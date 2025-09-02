// import { motion } from "framer-motion";
// import { AtSign, Phone, CheckCircle } from "lucide-react";

// const feedback = [
//   {
//     name: "Ayesha K.",
//     msg: "Skillivion changed my career path! I landed my first job through this internship.",
//     email: "ayesha.k@example.com",
//     phone: "+91 98765 43210",
//     company: "Google",
//     emoji: "🎉",
//   },
//   {
//     name: "Rahul D.",
//     msg: "Real mentors, real projects — best decision ever!",
//     email: "rahul.d@example.com",
//     phone: "+91 91234 56789",
//     company: "Microsoft",
//     emoji: "🚀",
//   },
//   {
//     name: "Neha S.",
//     msg: "The certificates and portfolio I built helped me crack interviews easily.",
//     email: "neha.s@example.com",
//     phone: "+91 99887 66554",
//     company: "Amazon",
//     emoji: "💼",
//   },
//   {
//     name: "Karan P.",
//     msg: "The hands-on experience was invaluable. Got hired at an MNC right after!",
//     email: "karan.p@example.com",
//     phone: "+91 98700 12345",
//     company: "Facebook",
//     emoji: "🔥",
//   },
//   {
//     name: "Simran T.",
//     msg: "Supportive mentors and real projects made all the difference.",
//     email: "simran.t@example.com",
//     phone: "+91 97654 32100",
//     company: "IBM",
//     emoji: "✨",
//   },
//   {
//     name: "Vivek M.",
//     msg: "The internship boosted my confidence and skills to the next level.",
//     email: "vivek.m@example.com",
//     phone: "+91 91234 99887",
//     company: "Intel",
//     emoji: "💡",
//   },
//   {
//     name: "Pooja L.",
//     msg: "Amazing experience with real-world projects and supportive team.",
//     email: "pooja.l@example.com",
//     phone: "+91 98877 66543",
//     company: "Dell",
//     emoji: "🌟",
//   },
//   {
//     name: "Amit S.",
//     msg: "The mentors guided me throughout, helped me land my dream job.",
//     email: "amit.s@example.com",
//     phone: "+91 97654 88776",
//     company: "Cisco",
//     emoji: "🏆",
//   },
//   {
//     name: "Ritika B.",
//     msg: "Great projects and timely feedback made learning fun and effective.",
//     email: "ritika.b@example.com",
//     phone: "+91 98765 44321",
//     company: "Salesforce",
//     emoji: "🎯",
//   },
//   {
//     name: "Siddharth K.",
//     msg: "Highly recommend for anyone wanting a jumpstart into tech industry.",
//     email: "siddharth.k@example.com",
//     phone: "+91 91234 55678",
//     company: "Adobe",
//     emoji: "🚩",
//   },
// ];

// const emojiVariants = {
//   bounce: {
//     y: [0, -10, 0],
//     transition: {
//       repeat: Infinity,
//       duration: 2,
//       ease: "easeInOut",
//     },
//   },
// };

// const Reviews = () => {
//   return (
//     <section className="py-16 px-6 bg-gradient-to-b from-blue-50 to-white min-h-screen">
//       <h2 className="text-4xl font-extrabold text-center text-blue-700 mb-14 drop-shadow-md">
//         Student Reviews
//       </h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
//         {feedback.map((item, idx) => (
//           <motion.div
//             key={idx}
//             whileHover={{ scale: 1.05, boxShadow: "0 12px 20px rgba(59, 130, 246, 0.4)" }}
//             className="bg-white rounded-3xl p-8 shadow-lg flex flex-col justify-between border border-blue-200"
//           >
//             <motion.div
//               className="text-5xl mb-4 select-none"
//               variants={emojiVariants}
//               animate="bounce"
//             >
//               {item.emoji}
//             </motion.div>

//             <p className="text-gray-700 text-lg font-medium italic mb-6">"{item.msg}"</p>

//             <div className="mt-auto space-y-3">
//               <p className="font-semibold text-blue-800 text-xl">- {item.name}</p>

//               <div className="flex items-center gap-4 text-sm text-gray-600">
//                 <AtSign className="text-blue-600" size={16} />
//                 <a
//                   href={`mailto:${item.email}`}
//                   className="hover:text-blue-700 transition"
//                   aria-label={`Email ${item.name}`}
//                 >
//                   {item.email}
//                 </a>
//               </div>

//               <div className="flex items-center gap-4 text-sm text-gray-600">
//                 <Phone className="text-blue-600" size={16} />
//                 <a
//                   href={`tel:${item.phone}`}
//                   className="hover:text-blue-700 transition"
//                   aria-label={`Call ${item.name}`}
//                 >
//                   {item.phone}
//                 </a>
//               </div>

//               <div className="flex items-center gap-2 text-sm text-green-600 font-semibold">
//                 <CheckCircle size={18} /> Completed Internship at{" "}
//                 <span className="text-blue-700">{item.company}</span>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Reviews;

import { motion } from "framer-motion";
import { AtSign, Phone, CheckCircle } from "lucide-react";

const feedback = [
  {
    name: "Ayesha K.",
    msg: "Skillivion changed my career path! I landed my first job through this internship.",
    email: "ayesha.k@example.com",
    phone: "+91 98765 43210",
    company: "Google",
    emoji: "🎉",
  },
  {
    name: "Rahul D.",
    msg: "Real mentors, real projects — best decision ever!",
    email: "rahul.d@example.com",
    phone: "+91 91234 56789",
    company: "Microsoft",
    emoji: "🚀",
  },
  {
    name: "Neha S.",
    msg: "The certificates and portfolio I built helped me crack interviews easily.",
    email: "neha.s@example.com",
    phone: "+91 99887 66554",
    company: "Amazon",
    emoji: "💼",
  },
  {
    name: "Karan P.",
    msg: "The hands-on experience was invaluable. Got hired at an MNC right after!",
    email: "karan.p@example.com",
    phone: "+91 98700 12345",
    company: "Facebook",
    emoji: "🔥",
  },
  {
    name: "Simran T.",
    msg: "Supportive mentors and real projects made all the difference.",
    email: "simran.t@example.com",
    phone: "+91 97654 32100",
    company: "IBM",
    emoji: "✨",
  },
  {
    name: "Vivek M.",
    msg: "The internship boosted my confidence and skills to the next level.",
    email: "vivek.m@example.com",
    phone: "+91 91234 99887",
    company: "Intel",
    emoji: "💡",
  },
  {
    name: "Pooja L.",
    msg: "Amazing experience with real-world projects and supportive team.",
    email: "pooja.l@example.com",
    phone: "+91 98877 66543",
    company: "Dell",
    emoji: "🌟",
  },
  {
    name: "Amit S.",
    msg: "The mentors guided me throughout, helped me land my dream job.",
    email: "amit.s@example.com",
    phone: "+91 97654 88776",
    company: "Cisco",
    emoji: "🏆",
  },
  {
    name: "Ritika B.",
    msg: "Great projects and timely feedback made learning fun and effective.",
    email: "ritika.b@example.com",
    phone: "+91 98765 44321",
    company: "Salesforce",
    emoji: "🎯",
  },
  {
    name: "Siddharth K.",
    msg: "Highly recommend for anyone wanting a jumpstart into tech industry.",
    email: "siddharth.k@example.com",
    phone: "+91 91234 55678",
    company: "Adobe",
    emoji: "🚩",
  },
];

const emojiVariants = {
  bounce: {
    y: [0, -10, 0],
    transition: {
      repeat: Infinity,
      duration: 2,
      ease: "easeInOut",
    },
  },
};

const Reviews = () => {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-blue-50 to-white min-h-screen">
      <h2 className="text-4xl font-extrabold text-center text-blue-700 mb-14 drop-shadow-md">
        Student Reviews
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {feedback.map((item, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05, boxShadow: "0 12px 20px rgba(59, 130, 246, 0.4)" }}
            className="bg-white rounded-3xl p-8 shadow-lg flex flex-col justify-between border border-blue-200"
          >
            <motion.div
              className="text-5xl mb-4 select-none"
              variants={emojiVariants}
              animate="bounce"
            >
              {item.emoji}
            </motion.div>

            <p className="text-gray-700 text-lg font-medium italic mb-6">"{item.msg}"</p>

            <div className="mt-auto space-y-3">
              <p className="font-semibold text-blue-800 text-xl">- {item.name}</p>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <AtSign className="text-blue-600" size={16} />
                <a
                  href={`mailto:${item.email}`}
                  className="hover:text-blue-700 transition"
                  aria-label={`Email ${item.name}`}
                >
                  {item.email}
                </a>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <Phone className="text-blue-600" size={16} />
                <a
                  href={`tel:${item.phone}`}
                  className="hover:text-blue-700 transition"
                  aria-label={`Call ${item.name}`}
                >
                  {item.phone}
                </a>
              </div>

              <div className="flex items-center gap-2 text-sm text-green-600 font-semibold">
                <CheckCircle size={18} /> Completed intern at Skillivion and Working at{" "}
                <span className="text-blue-700">@{item.company}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
