/* eslint-disable @typescript-eslint/no-unused-vars */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-unused-expressions */
// "use client";

// import { useUser } from "@/app/Provider";
// import { supabase } from "@/services/supabaseClient";
// import { useParams } from "next/navigation";
// import React, { useEffect, useState } from "react";
// import InterviewDetailContainer from "./_components/InterviewDetailContainer";
// import CandidatList from "./_components/CandidatList";

// // Type for individual feedback
// type InterviewFeedback = {
//   userEmail: string;
//   userName: string;
//   feedback: string;
//   created_at: string;
// };

// // Type for a single interview
// type Interview = {
//   jobPosition: string;
//   jobDescription: string;
//   interview_id: string;
//   duration: number;
//   type: string;
//   questionList: string[]; // or use `any[]` if needed
//   created_at: string;
//   interview_feedback: InterviewFeedback[];
// };

// const InterviewDetail = () => {
//   const params = useParams();
//   const interview_id =
//     typeof params?.interview_id === "string" ? params.interview_id : "";

//   const { user } = useUser();
//   const [interviewDetail, setInterviewDetail] = useState<Interview | null>(
//     null
//   );
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     user && GetInterviewDetail();
//   }, [user]);

//   const GetInterviewDetail = async () => {
//     try {
//       setLoading(true);
//       const { data: Interviews, error } = await supabase
//         .from("Interviews")
//         .select(
//           "jobPosition, jobDescription, interview_id, duration, type, questionList, created_at, interview_feedback(userEmail, userName, feedback, created_at)"
//         )
//         .eq("userEmail", user.email)
//         .eq("interview_id", interview_id);

//       if (error) {
//         throw error;
//       }
//       console.log("Interviews in GetInterviewDetail", Interviews);

//       if (Interviews && Interviews.length > 0) {
//         setInterviewDetail(Interviews[0]);
//       } else {
//         setInterviewDetail(null);
//       }
//     } catch (error: any) {
//       console.error("Error fetching interview:", error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   console.log("interviewDetail", interviewDetail);

//   return (
//     <div>
//       <h2 className="font-bold text-2xl mb-4">Interview Details</h2>
//       <InterviewDetailContainer interviewDetail={interviewDetail} />
//       <CandidatList detail={interviewDetail["interview_feedback"][0]} />
//     </div>
//   );
// };

// export default InterviewDetail;

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-expressions */
// "use client";

// import { useUser } from "@/app/Provider";
// import { supabase } from "@/services/supabaseClient";
// import { useParams } from "next/navigation";
// import React, { useEffect, useState } from "react";
// import InterviewDetailContainer from "./_components/InterviewDetailContainer";
// import CandidatList from "./_components/CandidatList";

// // Type for individual feedback
// type InterviewFeedback = {
//   userEmail: string;
//   userName: string;
//   feedback: string;
//   created_at: string;
// };

// // Type for a single interview
// type Interview = {
//   jobPosition: string;
//   jobDescription: string;
//   interview_id: string;
//   duration: number;
//   type: string;
//   questionList: string[]; // Array of interview questions (strings)
//   created_at: string;
//   interview_feedback: InterviewFeedback[]; // Array of interview feedback objects
// };

// // Type for the props of the CandidatList component (feedback data)
// type CandidatListProps = {
//   detail: InterviewFeedback | null;
// };

// const InterviewDetail = () => {
//   const params = useParams();
//   const interview_id =
//     typeof params?.interview_id === "string" ? params.interview_id : "";

//   const { user } = useUser();
//   const [interviewDetail, setInterviewDetail] = useState<Interview | null>(
//     null
//   );
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (user) {
//       GetInterviewDetail();
//     }
//   }, [user]);

//   const GetInterviewDetail = async () => {
//     try {
//       setLoading(true);
//       const { data: Interviews, error } = await supabase
//         .from("Interviews")
//         .select(
//           "jobPosition, jobDescription, interview_id, duration, type, questionList, created_at, interview_feedback(userEmail, userName, feedback, created_at)"
//         )
//         .eq("userEmail", user.email)
//         .eq("interview_id", interview_id);

//       if (error) {
//         throw error;
//       }
//       console.log("Interviews in GetInterviewDetail", Interviews);

//       if (Interviews && Interviews.length > 0) {
//         setInterviewDetail(Interviews[0]);
//       } else {
//         setInterviewDetail(null);
//       }
//     } catch (error: any) {
//       console.error("Error fetching interview:", error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   console.log("interviewDetail", interviewDetail);

//   return (
//     <div>
//       <h2 className="font-bold text-2xl mb-4">Interview Details</h2>
//       <InterviewDetailContainer interviewDetail={interviewDetail} />
//       {interviewDetail?.interview_feedback?.length > 0 && (
//         <CandidatList detail={interviewDetail.interview_feedback[0]} />
//       )}
//     </div>
//   );
// };

// export default InterviewDetail;

// import { useUser } from "@/app/Provider";
// import { supabase } from "@/services/supabaseClient";
// import { useParams } from "next/navigation";
// import React, { useEffect, useState } from "react";
// import InterviewDetailContainer from "./_components/InterviewDetailContainer";
// import CandidatList from "./_components/CandidatList";
// import { Interview } from "@/lib/type";
// // import { Interview } from "@/types"; // Import the Interview type

// const InterviewDetail = () => {
//   const params = useParams();
//   const interview_id =
//     typeof params?.interview_id === "string" ? params.interview_id : "";

//   const { user } = useUser();
//   const [interviewDetail, setInterviewDetail] = useState<Interview | null>(
//     null
//   );
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (user) {
//       GetInterviewDetail();
//     }
//   }, [user]);

//   const GetInterviewDetail = async () => {
//     try {
//       setLoading(true);
//       const { data: Interviews, error } = await supabase
//         .from("Interviews")
//         .select(
//           "jobPosition, jobDescription, interview_id, duration, type, questionList, created_at, interview_feedback(userEmail, userName, feedback, created_at)"
//         )
//         .eq("userEmail", user.email)
//         .eq("interview_id", interview_id);

//       if (error) {
//         throw error;
//       }
//       console.log("Interviews in GetInterviewDetail", Interviews);

//       if (Interviews && Interviews.length > 0) {
//         setInterviewDetail(Interviews[0]);
//       } else {
//         setInterviewDetail(null);
//       }
//     } catch (error: any) {
//       console.error("Error fetching interview:", error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   console.log("interviewDetail", interviewDetail);

//   return (
//     <div>
//       <h2 className="font-bold text-2xl mb-4">Interview Details</h2>
//       <InterviewDetailContainer interviewDetail={interviewDetail} />
//       {interviewDetail?.interview_feedback?.length > 0 && (
//         <CandidatList detail={interviewDetail.interview_feedback[0]} />
//       )}
//     </div>
//   );
// };

// export default InterviewDetail;

// "use client";

// import { useUser } from "@/app/Provider";
// import { supabase } from "@/services/supabaseClient";
// import { useParams } from "next/navigation";
// import React, { useEffect, useState } from "react";
// import InterviewDetailContainer from "./_components/InterviewDetailContainer";
// import CandidatList from "./_components/CandidatList";
// import { Interview } from "@/lib/type";

// const InterviewDetail = () => {
//   const params = useParams();
//   const interview_id =
//     typeof params?.interview_id === "string" ? params.interview_id : "";

//   const { user }: any = useUser();
//   const [interviewDetail, setInterviewDetail] = useState<Interview | null>(
//     null
//   );
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (user) {
//       GetInterviewDetail();
//     }
//   }, [user]);

//   const GetInterviewDetail = async () => {
//     try {
//       setLoading(true);
//       const { data: Interviews, error } = await supabase
//         .from("Interviews")
//         .select(
//           "jobPosition, jobDescription, interview_id, duration, type, questionList, created_at, interview_feedback(userEmail, userName, feedback, created_at)"
//         )
//         .eq("userEmail", user.email)
//         .eq("interview_id", interview_id);

//       if (error) {
//         throw error;
//       }

//       if (Interviews && Interviews.length > 0) {
//         setInterviewDetail(Interviews[0]);
//       } else {
//         setInterviewDetail(null);
//       }
//     } catch (error: any) {
//       console.error("Error fetching interview:", error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   console.log("interviewDetail", interviewDetail);

//   return (
//     <div>
//       <h2 className="font-bold text-2xl mb-4">Interview Details</h2>
//       <InterviewDetailContainer interviewDetail={interviewDetail} />

//       {/* Check if interviewDetail and interview_feedback are not undefined or null */}
//       {interviewDetail?.interview_feedback &&
//         interviewDetail.interview_feedback.length > 0 && (
//           <CandidatList candidatList={interviewDetail.interview_feedback} />
//         )}
//     </div>
//   );
// };

// export default InterviewDetail;

"use client";

import { useUser } from "@/app/Provider";
import { supabase } from "@/services/supabaseClient";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import InterviewDetailContainer from "./_components/InterviewDetailContainer";
import CandidatList from "./_components/CandidatList";
import { Interview } from "@/lib/type";
import {
  Loader2,
  AlertCircle,
  Users,
  FileText,
  Calendar,
  Clock,
} from "lucide-react";

const InterviewDetail = () => {
  const params = useParams();
  const interview_id =
    typeof params?.interview_id === "string" ? params.interview_id : "";

  const { user }: any = useUser();
  const [interviewDetail, setInterviewDetail] = useState<Interview | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      GetInterviewDetail();
    }
  }, [user]);

  const GetInterviewDetail = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data: Interviews, error } = await supabase
        .from("Interviews")
        .select(
          "jobPosition, jobDescription, interview_id, duration, type, questionList, created_at, interview_feedback(userEmail, userName, feedback, created_at)"
        )
        .eq("userEmail", user.email)
        .eq("interview_id", interview_id);

      if (error) {
        throw error;
      }

      if (Interviews && Interviews.length > 0) {
        setInterviewDetail(Interviews[0]);
      } else {
        setInterviewDetail(null);
        setError("Interview not found or you don't have access to it.");
      }
    } catch (error: any) {
      console.error("Error fetching interview:", error.message);
      setError("Failed to load interview details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
            <div className="absolute inset-0 w-12 h-12 border-4 border-blue-200 rounded-full animate-pulse"></div>
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold text-slate-800 mb-2">
              Loading Interview
            </h3>
            <p className="text-slate-600 text-sm">
              Fetching interview details...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-6 max-w-md text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
              Something went wrong
            </h3>
            <p className="text-slate-600 mb-4">{error}</p>
            <button
              onClick={GetInterviewDetail}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const candidateCount = interviewDetail?.interview_feedback?.length || 0;
  const createdDate = interviewDetail
    ? new Date(interviewDetail.created_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Enhanced Header */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/60 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-indigo-600/10 px-4 sm:px-6 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-pulse"></div>
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-slate-800 via-blue-800 to-indigo-800 bg-clip-text text-transparent">
                  Interview Details
                </h1>
              </div>

              {interviewDetail && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2 px-3 py-2 bg-white/60 rounded-lg border border-slate-200/60">
                    <FileText
                      size={16}
                      className="text-blue-600 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 font-medium">
                        Position
                      </p>
                      <p className="text-sm font-semibold text-slate-800 truncate">
                        {interviewDetail.jobPosition}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-2 bg-white/60 rounded-lg border border-slate-200/60">
                    <Calendar
                      size={16}
                      className="text-emerald-600 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 font-medium">
                        Created
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {createdDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-2 bg-white/60 rounded-lg border border-slate-200/60">
                    <Users
                      size={16}
                      className="text-purple-600 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 font-medium">
                        Responses
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {candidateCount}{" "}
                        {candidateCount === 1 ? "Candidate" : "Candidates"}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {interviewDetail && (
              <div className="flex items-center gap-3">
                <div className="px-4 py-2 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 rounded-xl text-sm font-medium border border-emerald-200/60 shadow-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    Active Interview
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interview Details Container */}
      {interviewDetail && (
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/60 overflow-hidden hover:shadow-xl transition-shadow duration-300">
          <div className="bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-indigo-600/10 px-4 sm:px-6 py-4 border-b border-slate-200/60">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-slate-800 flex items-center gap-2">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
                  Interview Configuration
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Setup details and questions for this interview
                </p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium">
                <Clock size={14} />
                {interviewDetail.duration || "No duration set"}
              </div>
            </div>
          </div>
          <div className="p-4 sm:p-6">
            <InterviewDetailContainer interviewDetail={interviewDetail} />
          </div>
        </div>
      )}

      {/* Candidates Section */}
      {interviewDetail?.interview_feedback &&
        interviewDetail.interview_feedback.length > 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/60 overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="bg-gradient-to-r from-emerald-600/10 via-teal-600/10 to-cyan-600/10 px-4 sm:px-6 py-4 border-b border-slate-200/60">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-slate-800 flex items-center gap-2">
                    <div className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"></div>
                    Candidate Responses
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Review feedback and performance from all candidates
                  </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium">
                  <Users size={14} />
                  <span>
                    {candidateCount}{" "}
                    {candidateCount === 1 ? "Response" : "Responses"}
                  </span>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <CandidatList candidatList={interviewDetail.interview_feedback} />
            </div>
          </div>
        )}

      {/* Empty State for No Candidates */}
      {interviewDetail &&
        (!interviewDetail.interview_feedback ||
          interviewDetail.interview_feedback.length === 0) && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/60 overflow-hidden">
            <div className="p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                No Candidates Yet
              </h3>
              <p className="text-slate-600 max-w-md mx-auto mb-4">
                Once candidates complete this interview, their responses and
                feedback will appear here. Share your interview link to get
                started!
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                Waiting for responses...
              </div>
            </div>
          </div>
        )}
    </div>
  );
};

export default InterviewDetail;
