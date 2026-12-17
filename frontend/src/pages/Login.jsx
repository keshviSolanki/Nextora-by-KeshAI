// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Briefcase,
//   Sparkles,
//   ShieldCheck,
//   CheckCircle2,
//   ArrowRight,
//   Rocket,
//   Award,
//   Layers,
//   Fingerprint,
// } from "lucide-react";
// import { auth, googleProvider } from "../config/firebase";
// import { signInWithPopup } from "firebase/auth";
// import api from "../config/axios";

// const LoginPage = ({ onGoogleLogin }) => {
//   const [isLoading, setIsLoading] = useState(false);

//   // const handleGoogleSignIn = async () => {
//   //   setIsLoading(true);
//   //   try {
//   //     if (onGoogleLogin) {
//   //       await onGoogleLogin();
//   //     } else {
//   //       await new Promise((resolve) => setTimeout(resolve, 1200));
//   //       console.log("Google Sign-In triggered for Nextora");
//   //     }
//   //   } catch (error) {
//   //     console.error("Authentication failed:", error);
//   //   } finally {
//   //     setIsLoading(false);
//   //   }
//   // };

//   const handleGoogleSignIn = async () => {
//     setIsLoading(true);

//     try {
//       // Step 1: Authenticate user with Google using Firebase
//       const result = await signInWithPopup(auth, googleProvider);

//       // Step 2: Get Firebase ID token
//       const idToken = await result.user.getIdToken();

//       // Step 3: Send token to FastAPI backend using Axios
//       const response = await api.post("/auth/google", {
//         id_token: idToken,
//       });

//       // Step 4: Receive user details from backend
//       console.log("Login successful:", response.data);

//       // Step 5: Notify parent component if callback exists
//       if (onGoogleLogin) {
//         await onGoogleLogin(response.data);
//       }
//     } catch (error) {
//       console.error("Authentication failed:", error);

//       console.error("Backend error:", error.response?.data || error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#F7D6FA] via-[#EDE6FF] to-[#D8E8FF] flex items-center justify-center p-4 sm:p-6 md:p-10 font-sans text-slate-900">
//       {/* Low-Opacity Checkerboard Tile Pattern */}
//       <div
//         className="pointer-events-none absolute inset-0 opacity-[0.28]"
//         style={{
//           backgroundImage: `
//             linear-gradient(45deg, rgba(255, 255, 255, 0.75) 25%, transparent 25%),
//             linear-gradient(-45deg, rgba(255, 255, 255, 0.75) 25%, transparent 25%),
//             linear-gradient(45deg, transparent 75%, rgba(255, 255, 255, 0.75) 75%),
//             linear-gradient(-45deg, transparent 75%, rgba(255, 255, 255, 0.75) 75%)
//           `,
//           backgroundSize: "64px 64px",
//           backgroundPosition: "0 0, 0 32px, 32px -32px, -32px 0",
//         }}
//       />

//       {/* Subtle Decorative Curves & Floating Sparkles */}
//       <svg
//         className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
//         viewBox="0 0 1440 900"
//         fill="none"
//       >
//         <path
//           d="M-80 260 C 180 280, 260 540, 120 820"
//           stroke="#A855F7"
//           strokeWidth="1.5"
//           strokeOpacity="0.25"
//         />
//         <path
//           d="M1120 -40 C 1020 180, 1220 420, 1520 560"
//           stroke="#6366F1"
//           strokeWidth="1.5"
//           strokeOpacity="0.25"
//         />
//       </svg>

//       {/* Left & Right Ambient Sparkle Stars */}
//       <motion.div
//         animate={{
//           scale: [1, 1.25, 1],
//           opacity: [0.55, 1, 0.55],
//           rotate: [0, 15, 0],
//         }}
//         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//         className="pointer-events-none absolute left-[6%] top-[30%] text-purple-500/70 hidden sm:block"
//       >
//         <Sparkles className="h-6 w-6 fill-purple-400/50" />
//       </motion.div>

//       <motion.div
//         animate={{
//           scale: [1, 1.3, 1],
//           opacity: [0.5, 0.95, 0.5],
//           rotate: [0, -15, 0],
//         }}
//         transition={{
//           duration: 5,
//           repeat: Infinity,
//           ease: "easeInOut",
//           delay: 1,
//         }}
//         className="pointer-events-none absolute right-[6%] top-[42%] text-indigo-500/70 hidden sm:block"
//       >
//         <Sparkles className="h-6 w-6 fill-indigo-400/50" />
//       </motion.div>

//       {/* Main Wide Two-Column Card */}
//       <motion.div
//         initial={{ opacity: 0, y: 28, scale: 0.97 }}
//         animate={{ opacity: 1, y: 0, scale: 1 }}
//         transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
//         className="relative z-10 w-full max-w-5xl rounded-[2rem] border border-white/80 bg-white/85 shadow-[0_25px_70px_rgba(124,58,237,0.14)] backdrop-blur-2xl overflow-hidden"
//       >
//         {/* Top Bar inside Card */}
//         <div className="flex flex-wrap items-center justify-between gap-4 px-8 pt-8 sm:px-12 sm:pt-10">
//           {/* Brand Logo */}
//           <motion.div
//             initial={{ opacity: 0, x: -14 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.15, duration: 0.5 }}
//             className="flex items-center gap-3"
//           >
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-500 text-white shadow-md shadow-purple-500/25">
//               <Briefcase className="h-5 w-5" />
//             </div>
//             <div>
//               <div className="flex items-baseline gap-1.5">
//                 <span className="text-2xl font-extrabold tracking-tight text-slate-900">
//                   Next<span className="text-purple-600">ora</span>
//                 </span>
//                 <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[11px] font-semibold text-purple-700">
//                   by KeshAI
//                 </span>
//               </div>
//             </div>
//           </motion.div>

//           {/* Right Pill Tagline */}
//           <motion.div
//             initial={{ opacity: 0, x: 14 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.2, duration: 0.5 }}
//             className="hidden sm:flex items-center gap-3 text-xs font-semibold tracking-wide text-slate-500"
//           >
//             <span>Find • Apply • Grow</span>
//             <span className="h-px w-8 bg-purple-200" />
//           </motion.div>
//         </div>

//         {/* Two-Column Split Content */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-8 pb-10 pt-6 sm:px-12 sm:pb-12">
//           {/* LEFT COLUMN: Headline + Animated AI Career Spotlight Stack */}
//           <div className="lg:col-span-6 flex flex-col justify-between">
//             <motion.div
//               initial={{ opacity: 0, y: 16 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2, duration: 0.55 }}
//             >
//               <h1 className="text-3xl sm:text-4xl font-extrabold leading-[1.18] tracking-tight text-slate-900">
//                 Your Next Career{" "}
//                 <span className="block">
//                   Opportunity is a{" "}
//                   <span className="bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
//                     Click Away
//                   </span>
//                 </span>
//               </h1>

//               <p className="mt-3.5 max-w-md text-sm sm:text-[15px] leading-relaxed text-slate-500">
//                 AI-powered job matching, personalized career recommendations,
//                 and smart application tracking—built to land your dream role.
//               </p>

//               {/* Decorative Underline Accent */}
//               <div className="mt-4 h-1 w-28 rounded-full bg-gradient-to-r from-purple-400/70 to-pink-400/40" />
//             </motion.div>

//             {/* Floating AI Career Match Card & Orbital Badges */}
//             <div className="relative mt-8 h-60 w-full max-w-md mx-auto lg:mx-0 select-none flex items-center justify-center">
//               {/* Soft Ambient Aura Behind Card */}
//               <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-pink-200/70 via-purple-200/70 to-sky-200/70 blur-2xl" />

//               {/* Decorative Rotating Dashed Orbit Ring */}
//               <motion.div
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
//                 className="pointer-events-none absolute h-52 w-52 rounded-full border border-dashed border-purple-300/60"
//               />

//               {/* Floating Top-Left Pill: Career Rocket */}
//               <motion.div
//                 animate={{ y: [0, -8, 0] }}
//                 transition={{
//                   duration: 4,
//                   repeat: Infinity,
//                   ease: "easeInOut",
//                 }}
//                 className="absolute left-2 top-3 z-20 flex items-center gap-2 rounded-2xl border border-white bg-white/95 px-3.5 py-2 shadow-lg shadow-purple-500/10"
//               >
//                 <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 text-white">
//                   <Rocket className="h-3.5 w-3.5" />
//                 </div>
//                 <span className="text-xs font-bold text-slate-700">
//                   Fast-Track Apply
//                 </span>
//               </motion.div>

//               {/* Floating Bottom-Right Pill: Verified Match */}
//               <motion.div
//                 animate={{ y: [0, 8, 0] }}
//                 transition={{
//                   duration: 4.6,
//                   repeat: Infinity,
//                   ease: "easeInOut",
//                   delay: 0.5,
//                 }}
//                 className="absolute right-2 bottom-3 z-20 flex items-center gap-2 rounded-2xl border border-white bg-white/95 px-3.5 py-2 shadow-lg shadow-sky-500/10"
//               >
//                 <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-sky-600">
//                   <Award className="h-4 w-4" />
//                 </div>
//                 <div>
//                   <p className="text-[11px] font-extrabold text-slate-800">
//                     Top 5% Fit
//                   </p>
//                   <p className="text-[10px] text-slate-400">KeshAI Engine</p>
//                 </div>
//               </motion.div>

//               {/* Back Tilted Glass Card for Depth */}
//               <motion.div
//                 animate={{ rotate: [-6, -4, -6] }}
//                 transition={{
//                   duration: 6,
//                   repeat: Infinity,
//                   ease: "easeInOut",
//                 }}
//                 className="absolute h-36 w-68 rounded-3xl border border-purple-200/70 bg-gradient-to-br from-purple-100/80 to-pink-100/70 shadow-md"
//               />

//               {/* Main Foreground Glass Job Match Card */}
//               <motion.div
//                 initial={{ opacity: 0, y: 14, scale: 0.94 }}
//                 animate={{ opacity: 1, y: 0, scale: 1 }}
//                 transition={{ delay: 0.3, duration: 0.6 }}
//                 whileHover={{ y: -3, scale: 1.02 }}
//                 className="relative z-10 w-72 rounded-3xl border border-white bg-white/95 p-5 shadow-[0_18px_40px_rgba(124,58,237,0.14)] backdrop-blur-xl"
//               >
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-2.5">
//                     <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white shadow-sm">
//                       <Layers className="h-5 w-5" />
//                     </div>
//                     <div>
//                       <p className="text-xs font-extrabold text-slate-900">
//                         AI Role Match
//                       </p>
//                       <p className="text-[11px] text-slate-400">
//                         Personalized for you
//                       </p>
//                     </div>
//                   </div>

//                   <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-600">
//                     98%
//                   </span>
//                 </div>

//                 {/* Animated Skill Match Progress Bars */}
//                 <div className="mt-4 space-y-2.5">
//                   <div>
//                     <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1">
//                       <span>Skills Alignment</span>
//                       <span className="text-purple-600">98%</span>
//                     </div>
//                     <div className="h-1.5 w-full overflow-hidden rounded-full bg-purple-100">
//                       <motion.div
//                         initial={{ width: "0%" }}
//                         animate={{ width: "98%" }}
//                         transition={{
//                           delay: 0.5,
//                           duration: 1,
//                           ease: "easeOut",
//                         }}
//                         className="h-full rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-sky-500"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1">
//                       <span>Role Compatibility</span>
//                       <span className="text-sky-600">94%</span>
//                     </div>
//                     <div className="h-1.5 w-full overflow-hidden rounded-full bg-sky-100">
//                       <motion.div
//                         initial={{ width: "0%" }}
//                         animate={{ width: "94%" }}
//                         transition={{
//                           delay: 0.7,
//                           duration: 1,
//                           ease: "easeOut",
//                         }}
//                         className="h-full rounded-full bg-gradient-to-r from-purple-500 to-sky-500"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             </div>
//           </div>

//           {/* Vertical Divider on Desktop */}
//           <div className="hidden lg:flex lg:col-span-1 justify-center">
//             <div className="h-80 w-px bg-gradient-to-b from-transparent via-purple-200/80 to-transparent" />
//           </div>

//           {/* RIGHT COLUMN: Upgraded Signature Glass Auth Portal */}
//           <motion.div
//             initial={{ opacity: 0, x: 18 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.3, duration: 0.55 }}
//             className="lg:col-span-5 flex flex-col justify-center"
//           >
//             {/* Gradient Halo Wrapper */}
//             <div className="relative rounded-[1.85rem] p-[1.5px] bg-gradient-to-br from-pink-400/50 via-purple-400/50 to-sky-400/50 shadow-[0_20px_50px_rgba(124,58,237,0.14)]">
//               {/* Soft Inner Glow Orbs */}
//               <div className="pointer-events-none absolute -top-6 -right-6 h-28 w-28 rounded-full bg-pink-300/35 blur-2xl" />
//               <div className="pointer-events-none absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-sky-300/35 blur-2xl" />

//               {/* Frosted Glass Interior */}
//               <div className="relative overflow-hidden rounded-[1.8rem] bg-gradient-to-b from-white/95 via-purple-50/35 to-sky-50/45 p-7 sm:p-8 backdrop-blur-xl">
//                 {/* Top Header Row: Icon Badge + Live Ready Pill */}
//                 <div className="flex items-center justify-between gap-2 mb-5">
//                   <motion.div
//                     whileHover={{ rotate: [0, -8, 8, 0] }}
//                     transition={{ duration: 0.5 }}
//                     className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-500 via-purple-600 to-sky-500 text-white shadow-md shadow-purple-500/20"
//                   >
//                     <Fingerprint className="h-5 w-5" />
//                   </motion.div>

//                   <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200/80 bg-white/90 px-3 py-1 text-[11px] font-bold text-purple-700 shadow-2xs">
//                     <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
//                     1-Click Google SSO
//                   </span>
//                 </div>

//                 {/* Title & Subtitle */}
//                 <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900">
//                   Step Into{" "}
//                   <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-sky-600 bg-clip-text text-transparent">
//                     Nextora
//                   </span>
//                 </h2>
//                 <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
//                   Authenticate instantly with Google to unlock your AI career
//                   workspace.
//                 </p>

//                 {/* Signature Shimmer Google Auth Button */}
//                 <div className="mt-6">
//                   <motion.button
//                     type="button"
//                     onClick={handleGoogleSignIn}
//                     disabled={isLoading}
//                     whileHover={{ scale: 1.02, y: -2 }}
//                     whileTap={{ scale: 0.985 }}
//                     className="group relative flex w-full items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-r from-pink-500 via-purple-600 to-sky-500 p-[1.5px] shadow-[0_12px_28px_rgba(124,58,237,0.22)] transition-all hover:shadow-[0_16px_36px_rgba(124,58,237,0.32)] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
//                   >
//                     {/* Animated Light Sweep Shimmer */}
//                     <motion.div
//                       animate={{ x: ["-120%", "220%"] }}
//                       transition={{
//                         duration: 2.8,
//                         repeat: Infinity,
//                         repeatDelay: 2.2,
//                         ease: "easeInOut",
//                       }}
//                       className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
//                     />

//                     {/* Crisp White Inner Surface */}
//                     <div className="relative flex w-full items-center justify-between rounded-[14.5px] bg-white/95 px-4 py-3.5 transition-colors group-hover:bg-white/90">
//                       <div className="flex items-center gap-3">
//                         <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 shadow-2xs">
//                           {isLoading ? (
//                             <div className="h-4 w-4 animate-spin rounded-full border-2 border-purple-600 border-t-transparent" />
//                           ) : (
//                             <svg
//                               className="h-4 w-4 shrink-0"
//                               viewBox="0 0 24 24"
//                             >
//                               <path
//                                 fill="#4285F4"
//                                 d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
//                               />
//                               <path
//                                 fill="#34A853"
//                                 d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.02v3.14C3.05 21.2 7.24 24 12 24Z"
//                               />
//                               <path
//                                 fill="#FBBC05"
//                                 d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.02C.37 7.48 0 8.95 0 10.5s.37 3.02 1.02 4.32l4.01-3.14Z"
//                               />
//                               <path
//                                 fill="#EA4335"
//                                 d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.02 6.82l4.01 3.14c.98-2.94 3.73-5.21 6.97-5.21Z"
//                               />
//                             </svg>
//                           )}
//                         </div>
//                         <span className="text-[15px] font-bold text-slate-800">
//                           {isLoading ? "Connecting..." : "Continue with Google"}
//                         </span>
//                       </div>

//                       {!isLoading && (
//                         <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-50 text-purple-600 transition-all duration-200 group-hover:bg-purple-600 group-hover:text-white">
//                           <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
//                         </span>
//                       )}
//                     </div>
//                   </motion.button>
//                 </div>

//                 {/* Glass Pill Feature Chips */}
//                 <div className="mt-6 grid grid-cols-1 gap-2 border-t border-purple-200/50 pt-5">
//                   <div className="flex items-center gap-2.5 rounded-xl border border-white/80 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-600 shadow-2xs">
//                     <CheckCircle2 className="h-4 w-4 text-pink-500 shrink-0" />
//                     <span>Zero passwords — instant verified entry</span>
//                   </div>
//                   <div className="flex items-center gap-2.5 rounded-xl border border-white/80 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-600 shadow-2xs">
//                     <CheckCircle2 className="h-4 w-4 text-sky-500 shrink-0" />
//                     <span>Auto-syncs AI role alerts & saved jobs</span>
//                   </div>
//                 </div>

//                 {/* Security Footer */}
//                 <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400">
//                   <div className="flex items-center gap-1.5">
//                     <ShieldCheck className="h-4 w-4 text-purple-500 shrink-0" />
//                     <span>Google OAuth 2.0 Secured</span>
//                   </div>
//                   <span className="font-semibold text-purple-400">v2.0</span>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default LoginPage;

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Rocket,
  Award,
  Layers,
  Fingerprint,
} from "lucide-react";
import { auth, googleProvider } from "../config/firebase";
import { signInWithPopup } from "firebase/auth";
import api from "../config/axios";

const LoginPage = ({ onGoogleLogin }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);

    try {
      // Step 1: Authenticate user with Google using Firebase
      const result = await signInWithPopup(auth, googleProvider);

      // Step 2: Get Firebase ID token
      const idToken = await result.user.getIdToken();

      // Step 3: Send token to FastAPI backend using Axios
      const response = await api.post("/auth/google", {
        id_token: idToken,
      });

      // Step 4: Receive user details from backend
      console.log("Login successful:", response.data);

      // Step 5: Notify parent component if callback exists
      if (onGoogleLogin) {
        await onGoogleLogin(response.data);
      }
    } catch (error) {
      console.error("Authentication failed:", error);
      console.error("Backend error:", error.response?.data || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#ECECE9] via-[#F5F5F3] to-[#FCECE0] flex items-center justify-center p-4 sm:p-6 md:p-10 font-sans text-[#1B1B1B]">
      {/* Low-Opacity Charcoal Wash Checkerboard Tile Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(27, 27, 27, 0.035) 25%, transparent 25%),
            linear-gradient(-45deg, rgba(27, 27, 27, 0.035) 25%, transparent 25%),
            linear-gradient(45deg, transparent 75%, rgba(27, 27, 27, 0.035) 75%),
            linear-gradient(-45deg, transparent 75%, rgba(27, 27, 27, 0.035) 75%)
          `,
          backgroundSize: "64px 64px",
          backgroundPosition: "0 0, 0 32px, 32px -32px, -32px 0",
        }}
      />

      {/* Subtle Decorative Curves & Floating Sparkles */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 1440 900"
        fill="none"
      >
        <path
          d="M-80 260 C 180 280, 260 540, 120 820"
          stroke="#fb852b"
          strokeWidth="1.5"
          strokeOpacity="0.3"
        />
        <path
          d="M1120 -40 C 1020 180, 1220 420, 1520 560"
          stroke="#1B1B1B"
          strokeWidth="1.5"
          strokeOpacity="0.2"
        />
      </svg>

      {/* Left & Right Ambient Sparkle Stars */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.55, 1, 0.55],
          rotate: [0, 15, 0],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[6%] top-[30%] text-[#fb852b]/75 hidden sm:block"
      >
        <Sparkles className="h-6 w-6 fill-[#fb852b]/40" />
      </motion.div>

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.45, 0.85, 0.45],
          rotate: [0, -15, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="pointer-events-none absolute right-[6%] top-[42%] text-[#262626]/65 hidden sm:block"
      >
        <Sparkles className="h-6 w-6 fill-[#262626]/30" />
      </motion.div>

      {/* Main Wide Two-Column Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-5xl rounded-[2rem] border border-[#E2E2DF] bg-white/92 shadow-[0_25px_70px_rgba(27,27,27,0.09)] backdrop-blur-2xl overflow-hidden"
      >
        {/* Top Bar inside Card */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-8 pt-8 sm:px-12 sm:pt-10">
          {/* Brand Logo */}
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fb852b] text-white shadow-md shadow-[#fb852b]/25">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold tracking-tight text-[#1B1B1B]">
                  Next<span className="text-[#fb852b]">ora</span>
                </span>
                <span className="rounded-full bg-[#1B1B1B] px-2.5 py-0.5 text-[11px] font-semibold text-[#fb852b]">
                  by KeshAI
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Pill Tagline */}
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="hidden sm:flex items-center gap-3 text-xs font-semibold tracking-wide text-[#6B6B66]"
          >
            <span>Find • Apply • Grow</span>
            <span className="h-px w-8 bg-[#DCDCD8]" />
          </motion.div>
        </div>

        {/* Two-Column Split Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-8 pb-10 pt-6 sm:px-12 sm:pb-12">
          {/* LEFT COLUMN: Headline + Animated AI Career Spotlight Stack */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.55 }}
            >
              <h1 className="text-3xl sm:text-4xl font-extrabold leading-[1.18] tracking-tight text-[#1B1B1B]">
                Your Next Career{" "}
                <span className="block">
                  Opportunity is a{" "}
                  <span className="text-[#fb852b]">Click Away</span>
                </span>
              </h1>

              <p className="mt-3.5 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#52524E]">
                AI-powered job matching, personalized career recommendations,
                and smart application tracking—built to land your dream role.
              </p>

              {/* Decorative Underline Accent */}
              <div className="mt-4 h-1 w-28 rounded-full bg-gradient-to-r from-[#fb852b] to-[#1B1B1B]/30" />
            </motion.div>

            {/* Floating AI Career Match Card & Orbital Badges */}
            <div className="relative mt-8 h-60 w-full max-w-md mx-auto lg:mx-0 select-none flex items-center justify-center">
              {/* Soft Ambient Aura Behind Card */}
              <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#fb852b]/20 via-[#ECECE9]/80 to-[#1B1B1B]/10 blur-2xl" />

              {/* Decorative Rotating Dashed Orbit Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute h-52 w-52 rounded-full border border-dashed border-[#D4D4D0]"
              />

              {/* Floating Top-Left Pill: Career Rocket */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-2 top-3 z-20 flex items-center gap-2 rounded-2xl border border-[#E5E5E2] bg-white px-3.5 py-2 shadow-lg shadow-[#1B1B1B]/8"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1B1B1B] text-[#fb852b]">
                  <Rocket className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs font-bold text-[#1B1B1B]">
                  Fast-Track Apply
                </span>
              </motion.div>

              {/* Floating Bottom-Right Pill: Verified Match */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 4.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute right-2 bottom-3 z-20 flex items-center gap-2 rounded-2xl border border-[#E5E5E2] bg-white px-3.5 py-2 shadow-lg shadow-[#1B1B1B]/8"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF3E8] text-[#fb852b]">
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold text-[#1B1B1B]">
                    Top 5% Fit
                  </p>
                  <p className="text-[10px] text-[#8A8A84]">KeshAI Engine</p>
                </div>
              </motion.div>

              {/* Back Tilted Charcoal-Wash Card for Depth */}
              <motion.div
                animate={{ rotate: [-6, -4, -6] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute h-36 w-68 rounded-3xl border border-[#E2E2DF] bg-gradient-to-br from-[#EFEFED] to-[#FCECE0] shadow-md"
              />

              {/* Main Foreground Crisp White Job Match Card */}
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                whileHover={{ y: -3, scale: 1.02 }}
                className="relative z-10 w-72 rounded-3xl border border-[#E5E5E2] bg-white p-5 shadow-[0_18px_40px_rgba(27,27,27,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B1B1B] text-[#fb852b] shadow-sm">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-[#1B1B1B]">
                        AI Role Match
                      </p>
                      <p className="text-[11px] text-[#8A8A84]">
                        Personalized for you
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-[#FFF1E5] border border-[#FBC9A1] px-2.5 py-0.5 text-[11px] font-extrabold text-[#D96511]">
                    98%
                  </span>
                </div>

                {/* Animated Skill Match Progress Bars */}
                <div className="mt-4 space-y-2.5">
                  <div>
                    <div className="flex justify-between text-[10px] font-semibold text-[#6B6B66] mb-1">
                      <span>Skills Alignment</span>
                      <span className="text-[#fb852b] font-bold">98%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EFEFED]">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "98%" }}
                        transition={{
                          delay: 0.5,
                          duration: 1,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-[#fb852b]"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-semibold text-[#6B6B66] mb-1">
                      <span>Role Compatibility</span>
                      <span className="text-[#1B1B1B] font-bold">94%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EFEFED]">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "94%" }}
                        transition={{
                          delay: 0.7,
                          duration: 1,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-[#1B1B1B]"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Vertical Divider on Desktop */}
          <div className="hidden lg:flex lg:col-span-1 justify-center">
            <div className="h-80 w-px bg-gradient-to-b from-transparent via-[#DCDCD8] to-transparent" />
          </div>

          {/* RIGHT COLUMN: Signature Vintage Black & Tangerine Auth Portal */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.55 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            {/* Rim Wrapper */}
            <div className="relative rounded-[1.85rem] p-[1.5px] bg-gradient-to-br from-[#fb852b]/70 via-[#DCDCD8] to-[#1B1B1B]/60 shadow-[0_20px_50px_rgba(27,27,27,0.09)]">
              {/* Soft Inner Glow Orbs */}
              <div className="pointer-events-none absolute -top-6 -right-6 h-28 w-28 rounded-full bg-[#fb852b]/15 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-[#1B1B1B]/10 blur-2xl" />

              {/* Crisp Interior */}
              <div className="relative overflow-hidden rounded-[1.8rem] bg-gradient-to-b from-white via-[#FAFAFA] to-[#F4F4F2] p-7 sm:p-8">
                {/* Top Header Row: Icon Badge + Live Ready Pill */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <motion.div
                    whileHover={{ rotate: [0, -8, 8, 0] }}
                    transition={{ duration: 0.5 }}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1B1B1B] text-[#fb852b] shadow-md shadow-[#1B1B1B]/15"
                  >
                    <Fingerprint className="h-5 w-5" />
                  </motion.div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E2DF] bg-[#F4F4F2] px-3 py-1 text-[11px] font-bold text-[#1B1B1B]">
                    <span className="h-2 w-2 rounded-full bg-[#fb852b] animate-pulse" />
                    1-Click Google SSO
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#1B1B1B]">
                  Step Into <span className="text-[#fb852b]">Nextora</span>
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52524E]">
                  Authenticate instantly with Google to unlock your AI career
                  workspace.
                </p>

                {/* Signature Shimmer Google Auth Button */}
                <div className="mt-6">
                  <motion.button
                    type="button"
                    onClick={handleGoogleSignIn}
                    disabled={isLoading}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    className="group relative flex w-full items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-r from-[#1B1B1B] via-[#fb852b] to-[#1B1B1B] p-[1.5px] shadow-[0_12px_28px_rgba(27,27,27,0.14)] transition-all hover:shadow-[0_16px_36px_rgba(251,133,43,0.24)] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                  >
                    {/* Animated Light Sweep Shimmer */}
                    <motion.div
                      animate={{ x: ["-120%", "220%"] }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        repeatDelay: 2.2,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                    />

                    {/* Crisp White Inner Surface */}
                    <div className="relative flex w-full items-center justify-between rounded-[14.5px] bg-white px-4 py-3.5 transition-colors group-hover:bg-[#FAFAFA]">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F4F4F2] border border-[#E5E5E2] shadow-2xs">
                          {isLoading ? (
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#fb852b] border-t-transparent" />
                          ) : (
                            <svg
                              className="h-4 w-4 shrink-0"
                              viewBox="0 0 24 24"
                            >
                              <path
                                fill="#4285F4"
                                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                              />
                              <path
                                fill="#34A853"
                                d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.02v3.14C3.05 21.2 7.24 24 12 24Z"
                              />
                              <path
                                fill="#FBBC05"
                                d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.02C.37 7.48 0 8.95 0 10.5s.37 3.02 1.02 4.32l4.01-3.14Z"
                              />
                              <path
                                fill="#EA4335"
                                d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.02 6.82l4.01 3.14c.98-2.94 3.73-5.21 6.97-5.21Z"
                              />
                            </svg>
                          )}
                        </div>
                        <span className="text-[15px] font-bold text-[#1B1B1B]">
                          {isLoading ? "Connecting..." : "Continue with Google"}
                        </span>
                      </div>

                      {!isLoading && (
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF3E8] text-[#fb852b] transition-all duration-200 group-hover:bg-[#fb852b] group-hover:text-white">
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </span>
                      )}
                    </div>
                  </motion.button>
                </div>

                {/* Feature Chips */}
                <div className="mt-6 grid grid-cols-1 gap-2 border-t border-[#E5E5E2] pt-5">
                  <div className="flex items-center gap-2.5 rounded-xl border border-[#EAEAE7] bg-[#F7F7F5] px-3.5 py-2 text-xs font-medium text-[#2E2E2E]">
                    <CheckCircle2 className="h-4 w-4 text-[#fb852b] shrink-0" />
                    <span>Zero passwords — instant verified entry</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-[#EAEAE7] bg-[#F7F7F5] px-3.5 py-2 text-xs font-medium text-[#2E2E2E]">
                    <CheckCircle2 className="h-4 w-4 text-[#1B1B1B] shrink-0" />
                    <span>Auto-syncs AI role alerts & saved jobs</span>
                  </div>
                </div>

                {/* Security Footer */}
                <div className="mt-4 flex items-center justify-between text-[11px] text-[#8A8A84]">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#fb852b] shrink-0" />
                    <span>Google OAuth 2.0 Secured</span>
                  </div>
                  <span className="font-semibold text-[#1B1B1B]">v2.0</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
