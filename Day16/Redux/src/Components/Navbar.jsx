const Navbar = () => {
  return (
    <div className="bg-black text-white flex justify-center items-center p-4 sticky top-0">
      <h2 className="text-3xl font-bold">
        StateManagement: Using Redux In React
      </h2>
    </div>
  )
}
export default Navbar









// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   const [open, setOpen] = useState(false);

//   return (
//     <nav className="bg-black text-white sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
//         {/* Logo / Title */}
//         <h2 className="text-lg md:text-2xl font-bold text-center flex-1">
//           StateManagement: Using Redux In React
//         </h2>

//         {/* Hamburger button (mobile only) */}
//         <button
//           className="md:hidden text-2xl"
//           onClick={() => setOpen(!open)}
//         >
//           ☰
//         </button>

//         {/* Menu (desktop) */}
//         <ul className="hidden md:flex gap-6 ml-auto">
//           <li>
//             <Link to="/" className="hover:text-gray-400">Home</Link>
//           </li>
//           <li>
//             <Link to="/about" className="hover:text-gray-400">About</Link>
//           </li>
//           <li>
//             <Link to="/contact" className="hover:text-gray-400">Contact</Link>
//           </li>
//         </ul>
//       </div>

//       {/* Dropdown menu (mobile only) */}
//       {open && (
//         <ul className="md:hidden flex flex-col items-center bg-gray-800 py-4 space-y-3">
//           <li>
//             <Link to="/" onClick={() => setOpen(false)}>Home</Link>
//           </li>
//           <li>
//             <Link to="/about" onClick={() => setOpen(false)}>About</Link>
//           </li>
//           <li>
//             <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
//           </li>
//         </ul>
//       )}
//     </nav>
//   );
// };

// export default Navbar;