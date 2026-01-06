// /* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-unused-vars */
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { ArrowLeft, Clock, Copy, List, Mail, Plus } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import React from "react";
// import { toast } from "sonner";

// const InterviewLink = ({ interview_Id, formData }: any) => {
//   const url = process.env.NEXT_PUBLIC_HOST_URL + "/" + interview_Id;
//   const GetInterviewUrl = () => {
//     return url;
//   };

//   const onCopyLink = async () => {
//     await navigator.clipboard.writeText(url);
//     toast("Link copied to clipboard");
//   };
//   return (
//     <div className="flex flex-col items-center w-full justify-center mt-10">
//       <Image
//         src={"/check.png"}
//         alt="check"
//         width={200}
//         height={200}
//         className="w-[50px] h-[50px] "
//       />
//       <h2 className="font-bold text-lg mt-4">You AI Interview is Ready!</h2>
//       <p className="mt-3">
//         Share this link with your candidates to start the interview process.
//       </p>
//       <div className="w-full p-7 mt-6 rounded-xl shadow-md border">
//         <div className="flex justify-between items-center">
//           <h2 className="text-lg font-bold">Interview Link</h2>
//           <h2 className="p-1 px-2 text-primary bg-blue-50 rounded-4xl">
//             Valid for 30 Days
//           </h2>
//         </div>
//         <div className="mt-3 flex gap-3 items-center">
//           <Input defaultValue={GetInterviewUrl()} disabled />
//           <Button
//             onClick={() => onCopyLink()}
//             // variant="outline"
//             className="cursor-pointer"
//           >
//             <Copy /> Copy Link
//           </Button>
//         </div>
//         <hr className="my-5" />

//         <div className="flex gap-5">
//           <h2 className="text-sm text-gray-500 flex gap-2 items-center">
//             <Clock className="w-4 h-4" /> 30 Min
//           </h2>
//           <h2 className="text-sm text-gray-500 flex gap-2 items-center">
//             <List className="w-4 h-4" /> 10 Questions
//           </h2>
//           {/* <h2 className="text-sm text-gray-500 flex gap-2 items-center">
//             <Clock className="w-4 h-4" /> 30 Min
//           </h2> */}
//         </div>
//       </div>

//       <div className="mt-7 shadow border p-5 rounded-lg w-full">
//         <h2 className="font-bold">Share Via</h2>
//         <div className="flex gap-7 mt-2">
//           <Button variant="outline" className="">
//             <Mail /> Email
//           </Button>
//           <Button variant="outline" className="">
//             <Mail /> Slack
//           </Button>
//           <Button variant="outline" className="">
//             <Mail /> Whatsapp
//           </Button>
//         </div>
//       </div>
//       <div className="flex w-full gap-5 justify-between mt-6">
//         <Link href={"/dashboard"}>
//           <Button variant={"outline"}>
//             <ArrowLeft /> Back to Dashboard
//           </Button>
//         </Link>

//         <Link href={"/create-interview"}>
//           <Button>
//             <Plus /> Create New Interview
//           </Button>
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default InterviewLink;

/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-unused-vars */
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   ArrowLeft,
//   Clock,
//   Copy,
//   List,
//   Mail,
//   Plus,
//   Share2,
//   MessageCircle,
// } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import React from "react";
// import { toast } from "sonner";

// const InterviewLink = ({ interview_Id, formData }: any) => {
//   const url = process.env.NEXT_PUBLIC_HOST_URL + "/" + interview_Id;

//   const onCopyLink = async () => {
//     await navigator.clipboard.writeText(url);
//     toast.success("Interview link copied to clipboard!");
//   };

//   const onShare = async () => {
//     if (navigator.share) {
//       try {
//         await navigator.share({
//           title: "AI Interview Invitation",
//           text: "Here is your AI interview link:",
//           url,
//         });
//       } catch (error) {
//         console.log("Share cancelled:", error);
//       }
//     } else {
//       toast.error("Sharing is not supported on this device");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center w-full justify-center mt-10 max-w-2xl mx-auto">
//       <Image
//         src={"/check.png"}
//         alt="check"
//         width={50}
//         height={50}
//         className="w-[50px] h-[50px]"
//       />
//       <h2 className="font-bold text-xl mt-4">Your AI Interview is Ready!</h2>
//       <p className="mt-3 text-gray-600 text-center">
//         Share this link with your candidates to start the interview process.
//       </p>

//       {/* Interview Link Box */}
//       <div className="w-full p-7 mt-6 rounded-xl shadow-md border bg-white">
//         <div className="flex justify-between items-center">
//           <h2 className="text-lg font-bold">Interview Link</h2>
//           <span className="px-3 py-1 text-xs font-medium text-primary bg-blue-50 rounded-full">
//             Valid for 30 Days
//           </span>
//         </div>

//         <div className="mt-3 flex gap-3 items-center">
//           <Input value={url} disabled />
//           <Button onClick={onCopyLink} className="cursor-pointer">
//             <Copy className="h-4 w-4 mr-1" /> Copy
//           </Button>
//           <Button
//             variant="outline"
//             onClick={onShare}
//             className="cursor-pointer"
//           >
//             <Share2 className="h-4 w-4 mr-1" /> Share
//           </Button>
//         </div>

//         <hr className="my-5" />

//         <div className="flex gap-5 text-sm text-gray-500">
//           <span className="flex gap-2 items-center">
//             <Clock className="w-4 h-4" /> 30 Min
//           </span>
//           <span className="flex gap-2 items-center">
//             <List className="w-4 h-4" /> 10 Questions
//           </span>
//         </div>
//       </div>

//       {/* Share via options */}
//       <div className="mt-7 shadow border p-5 rounded-lg w-full bg-white">
//         <h2 className="font-bold mb-3">Share Via</h2>
//         <div className="flex gap-4">
//           <Button variant="outline" className="flex-1">
//             <Mail className="h-4 w-4 mr-2" /> Email
//           </Button>
//           <Button variant="outline" className="flex-1">
//             <MessageCircle className="h-4 w-4 mr-2" /> WhatsApp
//           </Button>
//         </div>
//       </div>

//       {/* Action buttons */}
//       <div className="flex w-full gap-5 justify-between mt-6">
//         <Link href={"/dashboard"}>
//           <Button variant="outline">
//             <ArrowLeft className="h-4 w-4 mr-1" /> Back to Dashboard
//           </Button>
//         </Link>

//         <Link href={"/create-interview"}>
//           <Button>
//             <Plus className="h-4 w-4 mr-1" /> Create New Interview
//           </Button>
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default InterviewLink;

/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Clock,
  Copy,
  List,
  Mail,
  Plus,
  Share2,
  MessageCircle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

const InterviewLink = ({ interview_Id }: any) => {
  const url = process.env.NEXT_PUBLIC_HOST_URL + "/" + interview_Id;

  const onCopyLink = async () => {
    await navigator.clipboard.writeText(url);
    toast.success("Interview link copied to clipboard!");
  };

  const onShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "AI Interview Invitation",
          text: "Here is your AI interview link:",
          url,
        });
      } catch (error) {
        console.log("Share cancelled:", error);
      }
    } else {
      toast.error("Sharing is not supported on this device");
    }
  };

  const onShareEmail = () => {
    const subject = "AI Interview Invitation";
    const body = `Hello,\n\nHere is your AI interview link:\n${url}\n\nBest of luck!`;
    window.open(
      `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        body
      )}`
    );
  };

  const onShareWhatsApp = () => {
    const message = `Hello,\nHere is your AI interview link:\n${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="flex flex-col items-center w-full justify-center mt-10 max-w-2xl mx-auto">
      <Image
        src={"/check.png"}
        alt="check"
        width={50}
        height={50}
        className="w-[50px] h-[50px]"
      />
      <h2 className="font-bold text-xl mt-4">Your AI Interview is Ready!</h2>
      <p className="mt-3 text-gray-600 text-center">
        Share this link with your candidates to start the interview process.
      </p>

      {/* Interview Link Box */}
      <div className="w-full p-7 mt-6 rounded-xl shadow-md border bg-white">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold">Interview Link</h2>
          <span className="px-3 py-1 text-xs font-medium text-primary bg-blue-50 rounded-full">
            Valid for 30 Days
          </span>
        </div>

        <div className="mt-3 flex gap-3 items-center">
          <Input value={url} disabled />
          <Button onClick={onCopyLink} className="cursor-pointer">
            <Copy className="h-4 w-4 mr-1" /> Copy
          </Button>
          <Button
            variant="outline"
            onClick={onShare}
            className="cursor-pointer"
          >
            <Share2 className="h-4 w-4 mr-1" /> Share
          </Button>
        </div>

        <hr className="my-5" />

        <div className="flex gap-5 text-sm text-gray-500">
          <span className="flex gap-2 items-center">
            <Clock className="w-4 h-4" /> 30 Min
          </span>
          <span className="flex gap-2 items-center">
            <List className="w-4 h-4" /> 10 Questions
          </span>
        </div>
      </div>

      {/* Share via options */}
      <div className="mt-7 shadow border p-5 rounded-lg w-full bg-white">
        <h2 className="font-bold mb-3">Share Via</h2>
        <div className="flex gap-4">
          <Button variant="outline" onClick={onShareEmail} className="flex-1">
            <Mail className="h-4 w-4 mr-2" /> Email
          </Button>
          <Button
            variant="outline"
            onClick={onShareWhatsApp}
            className="flex-1"
          >
            <MessageCircle className="h-4 w-4 mr-2" /> WhatsApp
          </Button>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex w-full gap-5 justify-between mt-6">
        <Link href={"/dashboard"}>
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back to Dashboard
          </Button>
        </Link>

        <Link href={"/create-interview"}>
          <Button>
            <Plus className="h-4 w-4 mr-1" /> Create New Interview
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default InterviewLink;
