// import { Mail, Phone } from "lucide-react";
import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Calendar,
  ShieldCheck,
  ExternalLink,
  User,
  Briefcase,
} from "lucide-react";

const Profile = () => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* left column */}
        <div className="col-span-1 bg-white border border-gray-200 shadow-sm rounded-xl p-6 flex flex-col items-center justify-center gap-4">
          {/* logo */}
          <div className="w-20 h-20 bg-primary text-white font-medium flex items-center justify-center text-3xl border-2 border-gray-400 rounded-full">
            AU
          </div>
          <div className="text-center border-b border-gray-200 w-full pb-4 mb-4">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Admin User
            </h1>

            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              Super Admin
            </div>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Joined Nov 27, 2026
            </p>
          </div>
          {/* email and phone */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {/* <Mail size={14} /> */}
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                <Mail size={14} />
              </div>
              <span className="text-sm text-text-primary font-light">
                admin@gmail.com
              </span>
            </div>
            <div className="flex items-center gap-2">
              {/* <Phone size={14} /> */}

              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                <Phone size={14} />
              </div>

              <span className="text-sm text-text-primary font-light">
                +91 98765 43210
              </span>
            </div>
          </div>
        </div>

        {/* right column */}
        <div
          className="col-span-2 space-y-6
        "
        >
          {/* About */}
          <div className="bg-white bordrr border-gray-200 shadow-sm rounded-xl p-6">
            <div className="flex gap-2">
              <User className="w-4 h-4 text-indigo-600" />
              <p className="text-sm text-text-primary font-light mb-4 uppercase">
                About
              </p>
            </div>
            <p className="text-sm text-text-primary font-light max-w-xl">
              Full-stack developer with 4+ years of experience. Passionate about
              building beutiful,scalable products.
            </p>
          </div>

          {/* Details */}
          <div className="bg-white bordrr border-gray-200 shadow-sm rounded-xl p-6">
            <div className="flex gap-2">
              <Briefcase className="w-4 h-4 text-indigo-600" />
              <p className="text-sm text-text-primary font-light mb-4 uppercase">
                Details
              </p>
            </div>
            <div className="text-sm text-text-primary font-light flex items-center gap-15 mb-2">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-slate-400" />
                Location
              </span>
              <span>Mumbai, India</span>
            </div>

            <div className="text-sm text-text-primary font-light flex items-center gap-16 mb-2">
              <span className="flex items-center gap-1">
                <Globe className="w-4 h-4 text-slate-400" />
                Website
              </span>
              <span>https://adminhub.com</span>
            </div>

            <div className="text-sm text-text-primary font-light flex items-center gap-19 mb-2">
              <span className="flex items-center gap-1">
                <Mail className="w-4 h-4 text-slate-400" />
                Email
              </span>
              <span>admin@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;

// import { Mail, Phone } from "lucide-react";
// import React from "react";
// import {
//   Mail,
//   Phone,
//   MapPin,
//   Globe,
//   Calendar,
//   ShieldCheck,
//   ExternalLink,
//   User,
//   Briefcase,
// } from "lucide-react";

// const Profile = () => {
//   return (
//     <>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//         {/* left column */}
//         <div className="col-span-1 bg-white border border-gray-200 shadow-sm rounded-xl p-6 flex flex-col items-center justify-center gap-4">
//           {/* logo */}
//           <div className="w-20 h-20 bg-primary text-white font-medium flex items-center justify-center text-3xl border-2 border-gray-400 rounded-full">
//             AU
//           </div>
//           <div className="text-center border-b border-gray-200 w-full pb-4 mb-4">
//             <h1 className="text-xl font-bold text-slate-900 tracking-tight">
//               Admin User
//             </h1>

//             <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
//               <ShieldCheck className="w-3.5 h-3.5" />
//               Super Admin
//             </div>

//             <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
//               <Calendar className="w-3.5 h-3.5 text-slate-400" />
//               Joined Nov 27, 2026
//             </p>
//           </div>
//           {/* email and phone */}
//           <div className="space-y-2">
//             <div className="flex items-center gap-2">
//               {/* <Mail size={14} /> */}
//               <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
//                 <Mail size={14} />
//               </div>
//               <span className="text-sm text-text-primary font-light">
//                 admin@gmail.com
//               </span>
//             </div>
//             <div className="flex items-center gap-2">
//               {/* <Phone size={14} /> */}

//               <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
//                 <Phone size={14} />
//               </div>

//               <span className="text-sm text-text-primary font-light">
//                 +91 98765 43210
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* right column */}
//         <div
//           className="col-span-2 space-y-6
//         "
//         >
//           {/* About */}
//           <div className="bg-white bordrr border-gray-200 shadow-sm rounded-xl p-6">
//             <div className="flex gap-2">
//               <User className="w-4 h-4 text-indigo-600" />
//               <p className="text-sm text-text-primary font-light mb-4 uppercase">
//                 About
//               </p>
//             </div>
//             <p className="text-sm text-text-primary font-light max-w-xl">
//               Full-stack developer with 4+ years of experience. Passionate about
//               building beutiful,scalable products.
//             </p>
//           </div>

//           {/* Details */}
//           <div className="bg-white bordrr border-gray-200 shadow-sm rounded-xl p-6">
//             <div className="flex gap-2">
//               <Briefcase className="w-4 h-4 text-indigo-600" />
//               <p className="text-sm text-text-primary font-light mb-4 uppercase">
//                 Details
//               </p>
//             </div>
//             <div className="text-sm text-text-primary font-light flex items-center gap-15 mb-2">
//               <span className="flex items-center gap-1">
//                 <MapPin className="w-4 h-4 text-slate-400" />
//                 Location
//               </span>
//               <span>Mumbai, India</span>
//             </div>

//             <div className="text-sm text-text-primary font-light flex items-center gap-16 mb-2">
//               <span className="flex items-center gap-1">
//                 <Globe className="w-4 h-4 text-slate-400" />
//                 Website
//               </span>
//               <span>https://adminhub.com</span>
//             </div>

//             <div className="text-sm text-text-primary font-light flex items-center gap-19 mb-2">
//               <span className="flex items-center gap-1">
//                 <Mail className="w-4 h-4 text-slate-400" />
//                 Email
//               </span>
//               <span>admin@gmail.com</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Profile;
