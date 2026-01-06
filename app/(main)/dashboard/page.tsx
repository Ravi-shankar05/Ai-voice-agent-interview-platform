/* eslint-disable react/no-unescaped-entities */
// "use client";

// /* eslint-disable @typescript-eslint/no-explicit-any */
// import React from "react";
// // import WelcomeContainer from "./_components/WelcomeContainer";
// import CreateOptions from "./_components/CreateOptions";
// import LatestInterviewsList from "./_components/LatestInterviewsList";
// import { useUser } from "@/app/Provider";

// const Dashboard = () => {
//   const { user }: any = useUser();
//   console.log("user", user);
//   return (
//     <div>
//       {/* <WelcomeContainer /> */}
//       <h2 className="my-3 font-bold text-2xl">Dashboard</h2>
//       <CreateOptions />
//       <LatestInterviewsList />
//     </div>
//   );
// };

// export default Dashboard;

// "use client";
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import React from "react";
// // import WelcomeContainer from "./_components/WelcomeContainer";
// import CreateOptions from "./_components/CreateOptions";
// import LatestInterviewsList from "./_components/LatestInterviewsList";
// import { useUser } from "@/app/Provider";

// const Dashboard = () => {
//   const { user }: any = useUser();
//   console.log("user", user);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       {/* Header Section */}
//       <div className="relative overflow-hidden bg-white/80 backdrop-blur-sm border-b border-slate-200/60">
//         <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-indigo-600/5"></div>
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-800 to-indigo-800 bg-clip-text text-transparent">
//                 Dashboard
//               </h1>
//               <p className="mt-2 text-slate-600 text-lg">
//                 Welcome back{user?.name ? `, ${user.name}` : ""}! Ready to
//                 create your next interview?
//               </p>
//             </div>
//             {user?.avatar && (
//               <div className="hidden sm:block">
//                 <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 p-0.5">
//                   <img
//                     src={user.avatar}
//                     alt="Profile"
//                     className="w-full h-full rounded-full object-cover"
//                   />
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="space-y-8">
//           {/* Create Options Section */}
//           <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl shadow-blue-900/5 border border-white/20 overflow-hidden">
//             <div className="bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-indigo-600/10 px-6 py-4 border-b border-slate-200/60">
//               <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
//                 <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
//                 Create New Interview
//               </h2>
//               <p className="text-sm text-slate-600 mt-1">
//                 Choose how you'd like to set up your next interview session
//               </p>
//             </div>
//             <div className="p-6">
//               <CreateOptions />
//             </div>
//           </div>

//           {/* Latest Interviews Section */}
//           <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl shadow-blue-900/5 border border-white/20 overflow-hidden">
//             <div className="bg-gradient-to-r from-emerald-600/10 via-teal-600/10 to-cyan-600/10 px-6 py-4 border-b border-slate-200/60">
//               <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
//                 <div className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>
//                 Recent Interviews
//               </h2>
//               <p className="text-sm text-slate-600 mt-1">
//                 Your latest interview sessions and results
//               </p>
//             </div>
//             <div className="p-6">
//               <LatestInterviewsList />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Decorative Elements */}
//       <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
//         <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-xl"></div>
//         <div className="absolute top-1/3 right-20 w-24 h-24 bg-gradient-to-r from-indigo-400/20 to-cyan-400/20 rounded-full blur-xl"></div>
//         <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-r from-purple-400/15 to-pink-400/15 rounded-full blur-xl"></div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
// import WelcomeContainer from "./_components/WelcomeContainer";
import CreateOptions from "./_components/CreateOptions";
import LatestInterviewsList from "./_components/LatestInterviewsList";
import { useUser } from "@/app/Provider";

const Dashboard = () => {
  const { user }: any = useUser();
  console.log("user", user);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header Section */}
      <div className="relative overflow-hidden bg-white/80 backdrop-blur-sm border-b border-slate-200/60">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-indigo-600/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-800 to-indigo-800 bg-clip-text text-transparent">
                Dashboard
              </h1>
              <p className="mt-2 text-slate-600 text-lg">
                Welcome back{user?.name ? `, ${user.name}` : ""}! Ready to
                create your next interview?
              </p>
            </div>
            {user?.avatar && (
              <div className="hidden sm:block">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 p-0.5">
                  <img
                    src={user.avatar}
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Create Options Section */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl shadow-blue-900/5 border border-white/20 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-indigo-600/10 px-6 py-4 border-b border-slate-200/60">
              <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
                Create New Interview
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Choose how you'd like to set up your next interview session
              </p>
            </div>
            <div className="p-6">
              <CreateOptions />
            </div>
          </div>

          {/* Latest Interviews Section */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl shadow-blue-900/5 border border-white/20 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-600/10 via-teal-600/10 to-cyan-600/10 px-6 py-4 border-b border-slate-200/60">
              <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <div className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>
                Recent Interviews
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Your latest interview sessions and results
              </p>
            </div>
            <div className="p-6">
              <LatestInterviewsList />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        {/* Mobile decorative elements - smaller and positioned for mobile */}
        <div className="absolute top-8 left-4 w-16 h-16 sm:top-10 sm:left-10 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-gradient-to-r from-blue-400/15 to-purple-400/15 sm:from-blue-400/20 sm:to-purple-400/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/4 right-4 w-12 h-12 sm:top-1/3 sm:right-20 sm:w-16 sm:h-16 lg:w-24 lg:h-24 bg-gradient-to-r from-indigo-400/15 to-cyan-400/15 sm:from-indigo-400/20 sm:to-cyan-400/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-16 left-1/5 w-20 h-20 sm:bottom-20 sm:left-1/4 sm:w-28 sm:h-28 lg:w-40 lg:h-40 bg-gradient-to-r from-purple-400/10 to-pink-400/10 sm:from-purple-400/15 sm:to-pink-400/15 rounded-full blur-xl"></div>
      </div>
    </div>
  );
};

export default Dashboard;
