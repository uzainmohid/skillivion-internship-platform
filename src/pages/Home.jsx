// import { Link } from 'react-router-dom';

// const Home = () => {
//   return (
//     <section className="bg-gradient-to-b from-blue-50 to-white dark:from-blue-950 dark:to-black text-gray-900 dark:text-white min-h-[90vh] flex items-center justify-center px-6">
//       <div className="max-w-5xl mx-auto text-center space-y-6">
//         <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-blue-800 dark:text-blue-300">
//           Empower Your Future with Real-World Internships
//         </h1>

//         <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
//           Skillivion is India’s leading platform bridging the gap between academic knowledge and industry skills.
//           Explore domain-specific internships, build real projects, and become career-ready with top mentors.
//         </p>

//         <div className="flex justify-center gap-4 flex-wrap">
//           <Link
//             to="/domains"
//             className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg text-sm font-semibold transition duration-200"
//           >
//             Explore Domains
//           </Link>
//           <Link
//             to="/dashboard"
//             className="bg-white dark:bg-gray-900 border border-blue-700 dark:border-blue-400 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950 px-6 py-3 rounded-lg text-sm font-semibold transition duration-200"
//           >
//             View Dashboard
//           </Link>
//         </div>

//         <div className="mt-10 grid gap-6 md:grid-cols-3 text-left">
//           <div className="bg-white dark:bg-blue-950 rounded-xl shadow-lg p-6 border border-blue-100 dark:border-blue-800 hover:shadow-xl transition">
//             <h3 className="text-lg font-bold mb-2 text-blue-800 dark:text-blue-300">Industry-Curated Domains</h3>
//             <p className="text-sm text-gray-700 dark:text-gray-400">Choose from AI, Web Dev, Data Science, and more — all designed with current market needs.</p>
//           </div>

//           <div className="bg-white dark:bg-blue-950 rounded-xl shadow-lg p-6 border border-blue-100 dark:border-blue-800 hover:shadow-xl transition">
//             <h3 className="text-lg font-bold mb-2 text-blue-800 dark:text-blue-300">Real Project Experience</h3>
//             <p className="text-sm text-gray-700 dark:text-gray-400">Work on real-world problems and projects that reflect actual company work culture.</p>
//           </div>

//           <div className="bg-white dark:bg-blue-950 rounded-xl shadow-lg p-6 border border-blue-100 dark:border-blue-800 hover:shadow-xl transition">
//             <h3 className="text-lg font-bold mb-2 text-blue-800 dark:text-blue-300">Career-Ready Dashboard</h3>
//             <p className="text-sm text-gray-700 dark:text-gray-400">Track your growth, showcase your achievements, and impress recruiters through your personalized dashboard.</p>
//           </div>
//         </div>
//       </div>
//     </section>


//   );
// };

// export default Home;

// import { Link } from 'react-router-dom';

// const Home = () => {
//   return (
//     <>
//       {/* Hero + Features Section */}
//       <section className="bg-gradient-to-b from-blue-50 to-white dark:from-blue-950 dark:to-black text-gray-900 dark:text-white min-h-[90vh] flex items-center justify-center px-6">
//         <div className="max-w-5xl mx-auto text-center space-y-6">
//           <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-blue-800 dark:text-blue-300">
//             Empower Your Future with Real-World Internships
//           </h1>

//           <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
//             Skillivion is India’s leading platform bridging the gap between academic knowledge and industry skills.
//             Explore domain-specific internships, build real projects, and become career-ready with top mentors.
//           </p>

//           <div className="flex justify-center gap-4 flex-wrap">
//             <Link
//               to="/domains"
//               className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg text-sm font-semibold transition duration-200"
//             >
//               Explore Domains
//             </Link>
//             <Link
//               to="/dashboard"
//               className="bg-white dark:bg-gray-900 border border-blue-700 dark:border-blue-400 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950 px-6 py-3 rounded-lg text-sm font-semibold transition duration-200"
//             >
//               View Dashboard
//             </Link>
//           </div>

//           <div className="mt-10 grid gap-6 md:grid-cols-3 text-left">
//             <div className="bg-white dark:bg-blue-950 rounded-xl shadow-lg p-6 border border-blue-100 dark:border-blue-800 hover:shadow-xl transition">
//               <h3 className="text-lg font-bold mb-2 text-blue-800 dark:text-blue-300">Industry-Curated Domains</h3>
//               <p className="text-sm text-gray-700 dark:text-gray-400">Choose from AI, Web Dev, Data Science, and more — all designed with current market needs.</p>
//             </div>

//             <div className="bg-white dark:bg-blue-950 rounded-xl shadow-lg p-6 border border-blue-100 dark:border-blue-800 hover:shadow-xl transition">
//               <h3 className="text-lg font-bold mb-2 text-blue-800 dark:text-blue-300">Real Project Experience</h3>
//               <p className="text-sm text-gray-700 dark:text-gray-400">Work on real-world problems and projects that reflect actual company work culture.</p>
//             </div>

//             <div className="bg-white dark:bg-blue-950 rounded-xl shadow-lg p-6 border border-blue-100 dark:border-blue-800 hover:shadow-xl transition">
//               <h3 className="text-lg font-bold mb-2 text-blue-800 dark:text-blue-300">Career-Ready Dashboard</h3>
//               <p className="text-sm text-gray-700 dark:text-gray-400">Track your growth, showcase your achievements, and impress recruiters through your personalized dashboard.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 👤 Student Testimonials Section */}
//       <section className="mt-20 bg-white dark:bg-blue-950 py-16 px-6">
//         <div className="max-w-6xl mx-auto text-center space-y-8">
//           <h2 className="text-3xl md:text-4xl font-bold text-blue-800 dark:text-blue-200">
//             Hear From Our Interns
//           </h2>
//           <p className="text-gray-700 dark:text-gray-400 max-w-3xl mx-auto">
//             Real experiences from students who transformed their careers through Skillivion's internship programs.
//           </p>

//           <div className="grid md:grid-cols-3 gap-6 mt-10">
//             {[
//               {
//                 name: "Ayesha R.",
//                 text: "Skillivion helped me land my first remote internship as a frontend developer. The hands-on projects were amazing!",
//               },
//               {
//                 name: "Rahul M.",
//                 text: "From zero experience to full-stack project deployment in just 6 weeks — truly an industry-relevant learning path.",
//               },
//               {
//                 name: "Sneha V.",
//                 text: "What makes Skillivion stand out is the mentorship and personal dashboard — it really helped me showcase my work to recruiters.",
//               },
//             ].map((testimonial, i) => (
//               <div
//                 key={i}
//                 className="bg-blue-50 dark:bg-blue-900 text-left rounded-xl p-6 shadow hover:shadow-lg transition"
//               >
//                 <p className="text-gray-800 dark:text-gray-200 mb-4 text-sm">
//                   “{testimonial.text}”
//                 </p>
//                 <h4 className="text-blue-800 dark:text-blue-300 font-semibold">
//                   — {testimonial.name}
//                 </h4>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 💼 Hiring Partners Logos Section */}
//       <div className="mt-14 text-center">
//   <h2 className="text-xl md:text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-6">
//     💼 Hiring Partners
//   </h2>
//   <div className="flex justify-center flex-wrap gap-10 items-center">
//     {[
//       {
//         name: "Accenture",
//         src: "https://upload.wikimedia.org/wikipedia/commons/2/29/Accenture-logo.svg",
//       },
//       {
//         name: "TCS",
//         src: "https://upload.wikimedia.org/wikipedia/commons/9/90/Tata_Consultancy_Services_Logo.svg",
//       },
//       {
//         name: "Infosys",
//         src: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Infosys_Logo_2017.svg",
//       },
//       {
//         name: "Wipro",
//         src: "https://upload.wikimedia.org/wikipedia/commons/6/60/Wipro_logo.svg",
//       },
//       {
//         name: "Microsoft",
//         src: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
//       },
//       {
//         name: "Amazon",
//         src: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
//       },
//     ].map(({ name, src }) => (
//       <img
//         key={name}
//         src={src}
//         alt={`${name} logo`}
//         className="
//           h-12 md:h-16
//           grayscale 
//           hover:grayscale-0 
//           hover:scale-110
//           transition
//           duration-300
//           cursor-pointer
//           drop-shadow-lg
//         "
//         loading="lazy"
//         decoding="async"
//       />
//     ))}
//   </div>
// </div>
//     </>
//   );
// };

// export default Home;


import { Link } from 'react-router-dom';

const Home = () => {
  const partners = [
    {
      name: 'Accenture',
      src: 'https://1000logos.net/wp-content/uploads/2021/05/Accenture-logo.png',
    },
    {
      name: 'TCS',
      src: 'https://companieslogo.com/img/orig/TCS.NS_BIG-0e0f8579.png?t=1633186503',
    },
    {
      name: 'Infosys',
      src: 'https://companieslogo.com/img/orig/INFY.NS_BIG-682a7c34.png?t=1633186503',
    },
    {
      name: 'Wipro',
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Wipro_logo.svg/2560px-Wipro_logo.svg.png',
    },
    {
      name: 'Microsoft',
      src: 'https://1000logos.net/wp-content/uploads/2021/04/Microsoft-logo.png',
    },
    {
      name: 'Amazon',
      src: 'https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo.png',
    },
  ];

  return (
    <>
      {/* Hero + Features */}
      <section className="bg-gradient-to-b from-blue-50 to-white dark:from-blue-950 dark:to-black text-gray-900 dark:text-white min-h-[90vh] flex items-center justify-center px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-blue-800 dark:text-blue-300">
            Empower Your Future with Real-World Internships
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Skillivion is India’s leading platform bridging the gap between academic knowledge and industry skills.
            Explore domain-specific internships, build real projects, and become career-ready with top mentors.
          </p>

          {/* CTA Buttons */}
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              to="/domains"
              className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg text-sm font-semibold transition duration-200"
            >
              Explore Domains
            </Link>
            <Link
              to="/dashboard"
              className="bg-white dark:bg-gray-900 border border-blue-700 dark:border-blue-400 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950 px-6 py-3 rounded-lg text-sm font-semibold transition duration-200"
            >
              View Dashboard
            </Link>
          </div>

          {/* Feature Highlights */}
          <div className="mt-10 grid gap-6 md:grid-cols-3 text-left">
            {[
              {
                title: 'Industry-Curated Domains',
                desc: 'Choose from AI, Web Dev, Data Science, and more — all designed with current market needs.',
              },
              {
                title: 'Real Project Experience',
                desc: 'Work on real-world problems and projects that reflect actual company work culture.',
              },
              {
                title: 'Career-Ready Dashboard',
                desc: 'Track your growth, showcase your achievements, and impress recruiters through your personalized dashboard.',
              },
            ].map(({ title, desc }, i) => (
              <div
                key={i}
                className="bg-white dark:bg-blue-950 rounded-xl shadow-lg p-6 border border-blue-100 dark:border-blue-800 hover:shadow-xl transition"
              >
                <h3 className="text-lg font-bold mb-2 text-blue-800 dark:text-blue-300">{title}</h3>
                <p className="text-sm text-gray-700 dark:text-gray-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mt-20 bg-white dark:bg-blue-950 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 dark:text-blue-200">
            Hear From Our Interns
          </h2>
          <p className="text-gray-700 dark:text-gray-400 max-w-3xl mx-auto">
            Real experiences from students who transformed their careers through Skillivion's internship programs.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              {
                name: 'Ayesha R.',
                text: 'Skillivion helped me land my first remote internship as a frontend developer. The hands-on projects were amazing!',
              },
              {
                name: 'Rahul M.',
                text: 'From zero experience to full-stack project deployment in just 6 weeks — truly an industry-relevant learning path.',
              },
              {
                name: 'Sneha V.',
                text: 'What makes Skillivion stand out is the mentorship and personal dashboard — it really helped me showcase my work to recruiters.',
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="bg-blue-50 dark:bg-blue-900 text-left rounded-xl p-6 shadow hover:shadow-lg transition"
              >
                <p className="text-gray-800 dark:text-gray-200 mb-4 text-sm">“{testimonial.text}”</p>
                <h4 className="text-blue-800 dark:text-blue-300 font-semibold">— {testimonial.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Partners */}
      {/* <section className="mt-20 bg-gray-50 dark:bg-black py-16 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-10">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-800 dark:text-blue-200">
            💼 Trusted by Leading Companies
          </h2>

          <div className="flex justify-center flex-wrap gap-10 items-center">
            {partners.map(({ name, src }) => (
              <img
                key={name}
                src={src}
                alt={`${name} logo`}
                className="h-12 md:h-16 object-contain grayscale hover:grayscale-0 hover:scale-110 transition duration-300 cursor-pointer drop-shadow"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section> */}
      {/* Hiring Partners */}
{/* <div className="mt-16">
  <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-blue-800 dark:text-blue-300">
    💼 Our Hiring Partners
  </h2>
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 place-items-center">
    {[
      { name: 'Amazon', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg' },
      { name: 'Google', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg' },
      { name: 'Microsoft', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoft/microsoft-original.svg' },
      { name: 'Accenture', url: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Accenture-logo.png' },
      { name: 'IBM', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ibm/ibm-original.svg' },
      { name: 'Facebook', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg' },
      { name: 'LinkedIn', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg' },
      { name: 'TCS', url: 'https://companieslogo.com/img/orig/TCS.BO-3b3ec886.png?t=1633519110' },
    ].map((partner) => (
      <div
        key={partner.name}
        className="group transition-transform transform hover:scale-105 hover:shadow-xl bg-white dark:bg-blue-950 p-3 rounded-xl border border-gray-200 dark:border-blue-800"
      >
        <img
          src={partner.url}
          alt={partner.name}
          className="h-12 object-contain grayscale group-hover:grayscale-0 transition duration-300"
        />
      </div>
    ))}
  </div>
</div> */}
    <div className="mt-16">
  <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-blue-800 dark:text-blue-300">
    💼 Our Hiring Partners
  </h2>
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 place-items-center">
    {[
      {
        name: 'Amazon',
        url: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg'
      },
      {
        name: 'Google',
        url: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg'
      },
      {
        name: 'Microsoft',
        url: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg'
      },
      {
        name: 'NetFlix',
        url: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg'
      },
      {
        name: 'Facebook',
        url: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg'
      },
      {
        name: 'LinkedIn',
        url: 'https://upload.wikimedia.org/wikipedia/commons/0/01/LinkedIn_Logo.svg'
      },
      {
        name: 'Apple',
        url: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg'      
      },
      {
        name: 'IBM',
        url: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg'
      },
    ].map((partner) => (
      <div
        key={partner.name}
        className="group transition-transform transform hover:scale-105 hover:shadow-xl bg-white dark:bg-blue-950 p-3 rounded-xl border border-gray-200 dark:border-blue-800"
      >
        <img
          src={partner.url}
          alt={partner.name}
          className="h-12 object-contain grayscale group-hover:grayscale-0 transition duration-300"
        />
      </div>
    ))}
  </div>
</div>
    </>
  );
};

export default Home;
