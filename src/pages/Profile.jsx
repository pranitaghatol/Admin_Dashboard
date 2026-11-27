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
//       <div className="min-h-screen bg-slate-50/80 py-10 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
//           {/* Left Column: Profile Summary Card */}
//           <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
//             {/* Top Decorative Banner */}
//             <div className="h-24 bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600" />

//             <div className="px-6 pb-6 text-center">
//               {/* Avatar with Ring & Status Dot */}
//               <div className="relative inline-block -mt-12 mb-3">
//                 <div className="w-24 h-24 rounded-full bg-indigo-600 ring-4 ring-white shadow-md flex items-center justify-center text-white text-2xl font-bold tracking-wide">
//                   AU
//                 </div>
//                 <span
//                   title="Active"
//                   className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"
//                 />
//               </div>

//               {/* Name & Role Badge */}
//               <h1 className="text-xl font-bold text-slate-900 tracking-tight">
//                 Admin User
//               </h1>
//               <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
//                 <ShieldCheck className="w-3.5 h-3.5" />
//                 Super Admin
//               </div>

//               {/* Joined Date */}
//               <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
//                 <Calendar className="w-3.5 h-3.5 text-slate-400" />
//                 Joined Nov 27, 2026
//               </p>

//               {/* Divider */}
//               <div className="my-6 border-t border-slate-100" />

//               {/* Quick Contact Links */}
//               <div className="space-y-3 text-left">
//                 <a
//                   href="mailto:admin@gmail.com"
//                   className="flex items-center gap-3 p-2.5 rounded-xl text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
//                 >
//                   <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
//                     <Mail className="w-4 h-4" />
//                   </div>
//                   <span className="truncate font-medium">admin@gmail.com</span>
//                 </a>

//                 <a
//                   href="tel:+919876543210"
//                   className="flex items-center gap-3 p-2.5 rounded-xl text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
//                 >
//                   <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
//                     <Phone className="w-4 h-4" />
//                   </div>
//                   <span className="font-medium">+91 98765 43210</span>
//                 </a>
//               </div>
//             </div>
//           </div>

//           {/* Right Column: About & Details */}
//           <div className="lg:col-span-8 space-y-6">
//             {/* About Card */}
//             <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-7">
//               <div className="flex items-center gap-2 mb-3">
//                 <User className="w-4 h-4 text-indigo-600" />
//                 <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
//                   About
//                 </h2>
//               </div>
//               <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
//                 Full-stack developer with 4+ years of experience. Passionate
//                 about building beautiful, scalable products.
//               </p>
//             </div>

//             {/* Details Card */}
//             <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-7">
//               <div className="flex items-center gap-2 mb-4">
//                 <Briefcase className="w-4 h-4 text-indigo-600" />
//                 <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
//                   Details
//                 </h2>
//               </div>

//               <dl className="divide-y divide-slate-100">
//                 {/* Location */}
//                 <div className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
//                   <dt className="flex items-center gap-2.5 text-sm font-medium text-slate-500">
//                     <MapPin className="w-4 h-4 text-slate-400" />
//                     Location
//                   </dt>
//                   <dd className="text-sm font-medium text-slate-900 sm:text-right">
//                     Mumbai, India
//                   </dd>
//                 </div>

//                 {/* Website */}
//                 <div className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
//                   <dt className="flex items-center gap-2.5 text-sm font-medium text-slate-500">
//                     <Globe className="w-4 h-4 text-slate-400" />
//                     Website
//                   </dt>
//                   <dd className="text-sm font-medium sm:text-right">
//                     <a
//                       href="https://adminhub.com"
//                       target="_blank"
//                       rel="noreferrer"
//                       className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-700 transition-colors"
//                     >
//                       https://adminhub.com
//                       <ExternalLink className="w-3.5 h-3.5" />
//                     </a>
//                   </dd>
//                 </div>

//                 {/* Email */}
//                 <div className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
//                   <dt className="flex items-center gap-2.5 text-sm font-medium text-slate-500">
//                     <Mail className="w-4 h-4 text-slate-400" />
//                     Email
//                   </dt>
//                   <dd className="text-sm font-medium text-slate-900 sm:text-right">
//                     <a
//                       href="mailto:admin@gmail.com"
//                       className="hover:text-indigo-600 transition-colors"
//                     >
//                       admin@gmail.com
//                     </a>
//                   </dd>
//                 </div>
//               </dl>
//             </div>
//           </div>
//         </div>
//       </div>
//       );
//     </>
//   );
// };

// export default Profile;
