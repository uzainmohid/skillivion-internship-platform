// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, X } from 'lucide-react';

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const navItems = [
//     { name: 'Home', path: '/' },
//     { name: 'Domain Specialization', path: '/domains' },
//     { name: 'Internship Dashboard', path: '/dashboard' },
//     { name: 'Admin Panel', path: '/admin' },
//     { name: 'Student Review', path: '/reviews' },
//     { name: 'Reach Us', path: '/contact' },
//   ];

//   return (
//     <nav className="bg-blue-700 dark:bg-blue-950 text-white shadow-md sticky top-0 z-50 transition-colors duration-300">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
//         {/* Logo */}
//         <h1 className="text-2xl font-extrabold tracking-wide text-white">Skillivion</h1>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex space-x-6">
//           {navItems.map((item) => (
//             <Link
//               key={item.name}
//               to={item.path}
//               className="text-sm font-medium hover:text-yellow-300 transition-colors duration-200"
//             >
//               {item.name}
//             </Link>
//           ))}
//         </div>

//         {/* Mobile Menu Toggle */}
//         <div className="md:hidden">
//           <button onClick={() => setIsOpen(!isOpen)} className="text-white">
//             {isOpen ? <X size={26} /> : <Menu size={26} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Dropdown Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-blue-800 dark:bg-blue-900 px-4 pb-4 space-y-3">
//           {navItems.map((item) => (
//             <Link
//               key={item.name}
//               to={item.path}
//               onClick={() => setIsOpen(false)}
//               className="block text-sm font-medium text-white hover:text-yellow-300 transition-colors duration-200"
//             >
//               {item.name}
//             </Link>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, X } from 'lucide-react';
// import logo from '../assets/logo.png';
//  // <- replace with your correct path


// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const navItems = [
//     { name: 'Home', path: '/' },
//     { name: 'Domain Specialization', path: '/domains' },
//     { name: 'Internship Dashboard', path: '/dashboard' },
//     { name: 'Admin Panel', path: '/admin' },
//     { name: 'Student Review', path: '/reviews' },
//     { name: 'Reach Us', path: '/contact' },
//   ];

//   return (
//     <nav className="bg-white/30 dark:bg-gray-900/30 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
//         {/* Logo and Brand Name */}
//         <Link to="/" className="flex items-center space-x-3">
//           <img
//             src={logo}
//             alt="Skillivion Logo"
//             className="h-10 w-10 object-contain hover:scale-105 transition-transform duration-300"
//           />
//           <span className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">
//             Skilli<span className="text-orange-500">Vion</span>
//           </span>
//         </Link>

//         {/* Desktop Navigation */}
//         <div className="hidden md:flex space-x-8">
//           {navItems.map((item) => (
//             <Link
//               key={item.name}
//               to={item.path}
//               className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-orange-400 font-medium transition duration-300"
//             >
//               {item.name}
//             </Link>
//           ))}
//         </div>

//         {/* Mobile Menu Icon */}
//         <div className="md:hidden">
//           <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 dark:text-white focus:outline-none">
//             {isOpen ? <X size={26} /> : <Menu size={26} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Dropdown Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-white/70 dark:bg-gray-900/70 backdrop-blur-md px-6 pb-4 space-y-4">
//           {navItems.map((item) => (
//             <Link
//               key={item.name}
//               to={item.path}
//               onClick={() => setIsOpen(false)}
//               className="block text-gray-800 dark:text-white hover:text-blue-500 dark:hover:text-orange-400 font-medium transition duration-300"
//             >
//               {item.name}
//             </Link>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Domain Specialization', path: '/domains' },
    { name: 'Internship Dashboard', path: '/dashboard' },
    { name: 'Admin Panel', path: '/admin' },
    { name: 'Student Review', path: '/reviews' },
    { name: 'Reach Us', path: '/contact' },
  ];

  return (
    <nav className="bg-white/30 dark:bg-gray-900/30 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Brand name with quote */}
        <Link to="/" className="flex flex-col space-y-0.5">
          <span className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">
            Skilli<span className="text-orange-500">Vion</span>
          </span>
          <span className="text-sm italic text-gray-600 dark:text-gray-400">
            Empowering Skills, Building Futures
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-orange-400 font-medium transition duration-300"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 dark:text-white focus:outline-none">
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/70 dark:bg-gray-900/70 backdrop-blur-md px-6 pb-4 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block text-gray-800 dark:text-white hover:text-blue-500 dark:hover:text-orange-400 font-medium transition duration-300"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
