// const Contact = () => {
//   return (
//     <section className="p-10 bg-gray-50">
//       <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">Reach Us</h2>
//       <form className="max-w-xl mx-auto bg-white p-6 rounded shadow">
//         <div className="mb-4">
//           <label className="block text-sm font-medium mb-1">Name</label>
//           <input type="text" className="w-full border p-2 rounded" placeholder="Your Name" />
//         </div>
//         <div className="mb-4">
//           <label className="block text-sm font-medium mb-1">Email</label>
//           <input type="email" className="w-full border p-2 rounded" placeholder="you@example.com" />
//         </div>
//         <div className="mb-4">
//           <label className="block text-sm font-medium mb-1">Message</label>
//           <textarea rows="4" className="w-full border p-2 rounded" placeholder="Your message..." />
//         </div>
//         <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Send</button>
//       </form>
//     </section>
//   );
// };
// export default Contact;

import { Mail, User, MessageSquare, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-white py-16 px-4 md:px-20">
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center text-blue-800 mb-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Reach Us
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Contact Form */}
        <motion.form
          className="bg-white shadow-xl rounded-2xl p-8 space-y-6 border border-blue-100"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Name */}
          <div className="relative">
            <label className="block text-sm font-semibold text-blue-800 mb-1">Name</label>
            <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50">
              <User className="text-blue-500 mr-2" size={20} />
              <input
                type="text"
                className="w-full bg-transparent focus:outline-none"
                placeholder="Your Name"
              />
            </div>
          </div>

          {/* Email */}
          <div className="relative">
            <label className="block text-sm font-semibold text-blue-800 mb-1">Email</label>
            <div className="flex items-center border rounded-lg px-3 py-2 bg-gray-50">
              <Mail className="text-blue-500 mr-2" size={20} />
              <input
                type="email"
                className="w-full bg-transparent focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
          </div>

          {/* Message */}
          <div className="relative">
            <label className="block text-sm font-semibold text-blue-800 mb-1">Message</label>
            <div className="flex items-start border rounded-lg px-3 py-2 bg-gray-50">
              <MessageSquare className="text-blue-500 mr-2 mt-1" size={20} />
              <textarea
                rows="4"
                className="w-full bg-transparent focus:outline-none resize-none"
                placeholder="Your message..."
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            Send Message
          </button>
        </motion.form>

        {/* Map + Address */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
            <div className="flex items-center mb-2 text-blue-800 font-semibold">
              <MapPin className="mr-2" /> Our Location
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              No.123, Arcot Road,<br />
              Vadapalani, Chennai – 600026,<br />
              Tamil Nadu, India.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-blue-100">
            <iframe
              title="Vadapalani Google Map"
              src="https://www.google.com/maps?q=Vadapalani,+Chennai,+Tamil+Nadu+600026&output=embed"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[300px]"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
