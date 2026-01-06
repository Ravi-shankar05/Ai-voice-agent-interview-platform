/* eslint-disable @typescript-eslint/no-explicit-any */
// import React from "react";
// import moment from "moment";
// import { Button } from "@/components/ui/button";
// import { Copy, Send } from "lucide-react";

// const InterviewCard = ({ interview }) => {
//   return (
//     <div className="p-5 rounded-lg bg-gray-100 border shadow-sm">
//       <div className="flex items-center justify-between">
//         <div className="h-[40px] w-[40px] rounded-full bg-gray-500 text-white flex justify-center items-center"></div>
//         <h2 className="text-sm font-medium">
//           {moment(interview.created_at).format("DD MMM YYYY")}
//         </h2>
//       </div>
//       <h2 className="mt-3 font-bold text-lg">{interview?.jobPosition}</h2>
//       <h2 className="mt-2 ">{interview?.duration}</h2>

//       <div className="flex gap-3 w-full">
//         <Button variant={"outline"} className=" w-full">
//           <Copy /> Copy Link
//         </Button>
//         <Button className="bg-blue-500 text-white w-full">
//           <Send /> Send
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default InterviewCard;

// import React from "react";
// import moment from "moment";
// import { Button } from "@/components/ui/button";
// import { ArrowRight, Copy, Send } from "lucide-react";
// import { toast } from "sonner";
// import { useRouter } from "next/navigation";

// const InterviewCard = ({ interview, viedDetail = false }: any) => {
//   const formattedDate = moment(interview.created_at).format("DD MMM YYYY");
//   const jobPosition = interview?.jobPosition || "Untitled Position";
//   const duration = interview?.duration || "Not specified";
//   const router = useRouter();

//   const url = `${process.env.NEXT_PUBLIC_HOST_URL}/${interview.interview_id}`;
//   const copylink = () => {
//     navigator.clipboard.writeText(url);
//     toast("Link copied to clipboard");
//   };

//   const onSend = () => {
//     window.location.href = `mailto:tanmay602@gmail.com?subject=Interview Link&body=Please find the interview link attached.${url}`;
//     toast("Email sent successfully");
//   };

//   // console.log("interview", interview);

//   return (
//     <div className="p-6 rounded-xl bg-white border shadow-sm hover:shadow-md transition">
//       <div className="flex items-center justify-between mb-4">
//         {/* Placeholder avatar or initials */}
//         <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center font-semibold text-sm">
//           {jobPosition.charAt(0).toUpperCase()}
//         </div>
//         <span className="text-sm text-gray-500">{formattedDate}</span>
//       </div>

//       <h2 className="font-semibold text-lg text-gray-800">{jobPosition}</h2>
//       <h2 className="text-sm text-gray-600 mt-1 flex justify-between items-center">
//         Duration: {duration}
//         <span className="text-green-700">
//           {interview["interview_feedback"]?.length} Candidates
//         </span>
//       </h2>

//       {!viedDetail ? (
//         <div className="flex gap-3 mt-5">
//           <Button
//             variant="outline"
//             className="flex-1 flex items-center justify-center gap-x-2 cursor-pointer"
//             onClick={() => copylink()}
//           >
//             <Copy size={16} /> Copy Link
//           </Button>
//           <Button
//             className="flex-1 flex items-center justify-center gap-x-2 bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
//             onClick={() => onSend()}
//           >
//             <Send size={16} /> Send
//           </Button>
//         </div>
//       ) : (
//         <Button
//           className="mt-5 w-full cursor-pointer"
//           variant={"outline"}
//           onClick={() =>
//             router.push(
//               `/schedule-interview/${interview?.interview_id}/details`
//             )
//           }
//         >
//           View Detail <ArrowRight />
//         </Button>
//       )}
//     </div>
//   );
// };

// export default InterviewCard;

import React from "react";
import moment from "moment";
import { Button } from "@/components/ui/button";
import { ArrowRight, Copy, Send, Calendar, Clock, Users } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const InterviewCard = ({ interview, viedDetail = false }: any) => {
  const formattedDate = moment(interview.created_at).format("DD MMM YYYY");
  const jobPosition = interview?.jobPosition || "Untitled Position";
  const duration = interview?.duration || "Not specified";
  const candidateCount = interview["interview_feedback"]?.length || 0;
  const router = useRouter();

  const url = `${process.env.NEXT_PUBLIC_HOST_URL}/${interview.interview_id}`;

  const copylink = () => {
    navigator.clipboard.writeText(url);
    toast("Link copied to clipboard");
  };

  const onSend = () => {
    window.location.href = `mailto:tanmay602@gmail.com?subject=Interview Link&body=Please find the interview link attached.${url}`;
    toast("Email sent successfully");
  };

  const getInitials = (text: string) => {
    return text
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-lg hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-300 overflow-hidden">
      {/* Gradient Border Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/5 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>

      {/* Main Content */}
      <div className="relative p-4 sm:p-6">
        {/* Header Section */}
        <div className="flex items-start justify-between mb-4 sm:mb-5">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {/* Avatar */}
            <div className="flex-shrink-0 h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600 text-white flex items-center justify-center font-bold text-sm sm:text-base shadow-lg">
              {getInitials(jobPosition)}
            </div>

            {/* Title and Date */}
            <div className="flex-1 min-w-0">
              <h2 className="font-bold text-lg sm:text-xl text-slate-800 truncate mb-1">
                {jobPosition}
              </h2>
              <div className="flex items-center gap-1 text-slate-500">
                <Calendar size={14} className="flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium">
                  {formattedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex-shrink-0 px-2 sm:px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs sm:text-sm font-medium">
            Active
          </div>
        </div>

        {/* Stats Section */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-5 sm:mb-6">
          <div className="flex items-center gap-2 px-3 py-2 bg-slate-50/80 rounded-xl border border-slate-200/60 flex-1">
            <Clock size={16} className="text-blue-600 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-xs text-slate-500 font-medium">
                Duration
              </span>
              <p className="text-sm font-semibold text-slate-800 truncate">
                {duration}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 bg-slate-50/80 rounded-xl border border-slate-200/60 flex-1">
            <Users size={16} className="text-emerald-600 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-xs text-slate-500 font-medium">
                Candidates
              </span>
              <p className="text-sm font-semibold text-slate-800">
                {candidateCount} {candidateCount === 1 ? "Person" : "People"}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {!viedDetail ? (
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <Button
              variant="outline"
              className="flex-1 flex items-center justify-center gap-2 h-10 sm:h-11 border-slate-300 hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 rounded-xl font-medium"
              onClick={copylink}
            >
              <Copy size={16} className="text-slate-600" />
              <span className="text-sm">Copy Link</span>
            </Button>
            <Button
              className="flex-1 flex items-center justify-center gap-2 h-10 sm:h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl font-medium"
              onClick={onSend}
            >
              <Send size={16} />
              <span className="text-sm">Send Email</span>
            </Button>
          </div>
        ) : (
          <Button
            className="w-full h-11 bg-gradient-to-r from-slate-100 to-slate-50 hover:from-blue-50 hover:to-indigo-50 text-slate-800 hover:text-blue-700 border border-slate-300 hover:border-blue-300 transition-all duration-200 rounded-xl font-medium shadow-sm hover:shadow-md group"
            variant="outline"
            onClick={() =>
              router.push(
                `/schedule-interview/${interview?.interview_id}/details`
              )
            }
          >
            <span className="text-sm mr-2">View Details</span>
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Button>
        )}
      </div>

      {/* Subtle Background Pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-600/5 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
};

export default InterviewCard;
