"use client";

import React, { useState, useEffect } from "react";
import { Clock, Sparkles, CheckCircle2 } from "lucide-react";

const firstNames = [
  "Liam", "Emma", "Noah", "Olivia", "William", "Ava", "James", "Isabella", "Oliver", "Sophia",
  "Elijah", "Charlotte", "Lucas", "Mia", "Mason", "Amelia", "Ethan", "Harper", "Evelyn", "Logan",
  "Abigail", "Daniel", "Emily", "Jacob", "Ella", "Jackson", "Elizabeth", "Levi", "Camila", "Sebastian",
  "Sienna", "Mateo", "Scarlett", "Jack", "Victoria", "Owen", "Madison", "Theodore", "Luna", "Aiden",
  "Grace", "Samuel", "Chloe", "Joseph", "Penelope", "John", "Riley", "Wyatt"
];

const lastInitials = ["A.", "C.", "E.", "G.", "H.", "K.", "N.", "O.", "R.", "S.", "T.", "U.", "W.", "Y.", "Z."];

const actions = [
  "just claimed a $750 Best Buy card!",
  "just claimed a $750 Best Buy voucher!",
  "just unlocked reward eligibility!",
  "just completed the review survey!",
  "just completed all deal requirements!"
];

/**
 * Fisher-Yates shuffle algorithm to randomly shuffle array elements cleanly
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Generates a pre-shuffled list of combined names
 */
function generateShuffledNames(): string[] {
  const combinedNames: string[] = [];
  for (const first of firstNames) {
    for (const initial of lastInitials) {
      combinedNames.push(`${first} ${initial}`);
    }
  }
  return shuffleArray(combinedNames);
}

/**
 * AnnouncementBar Component (Best Buy Edition with Shuffled Names)
 */
const AnnouncementBar = () => {
  // Timer State (5 minutes / 300s)
  const [timeLeft, setTimeLeft] = useState(300);

  // Shuffled Queue State
  const [shuffledNames, setShuffledNames] = useState<string[]>([]);
  const [nameIndex, setNameIndex] = useState(0);
  const [currentAction, setCurrentAction] = useState(actions[0]);
  const [isVisible, setIsVisible] = useState(true);

  // Initialize shuffled names array on client mount
  useEffect(() => {
    const initialList = generateShuffledNames();
    setShuffledNames(initialList);
    setCurrentAction(actions[Math.floor(Math.random() * actions.length)]);
  }, []);

  // Countdown timer logic
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Social Proof rotation logic (Sequential loop through shuffled queue)
  useEffect(() => {
    if (shuffledNames.length === 0) return;

    const interval = setInterval(() => {
      setIsVisible(false); // Fade out

      setTimeout(() => {
        setNameIndex((prevIndex) => {
          const nextIndex = prevIndex + 1;
          // Re-shuffle when the whole list has been looped through
          if (nextIndex >= shuffledNames.length) {
            setShuffledNames(generateShuffledNames());
            return 0;
          }
          return nextIndex;
        });

        // Pick a random action each cycle
        setCurrentAction(actions[Math.floor(Math.random() * actions.length)]);
        setIsVisible(true); // Fade in
      }, 300);
    }, 4500);

    return () => clearInterval(interval);
  }, [shuffledNames]);

  // Format time as M:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const currentName = shuffledNames.length > 0 ? shuffledNames[nameIndex] : "Liam A.";

  return (
    <div className="sticky top-0 z-50 w-full bg-[#0046be] border-b border-[#003da6] py-2 px-4 shadow-[0_4px_20px_rgba(0,70,190,0.4)] backdrop-blur-md">
      {/* Sparkle Icons Background Accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25">
        <Sparkles 
          className="absolute left-[6%] top-1/2 -translate-y-1/2 w-4 h-4 text-[#fff200] animate-pulse" 
          strokeWidth={1.5}
        />
        <Sparkles 
          className="absolute right-[6%] top-1/2 -translate-y-1/2 w-4 h-4 text-[#fff200] animate-pulse" 
          strokeWidth={1.5}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center max-w-xl mx-auto space-y-1">
        {/* Dynamic Social Proof Toast Popup */}
        <div 
          className={`transition-all duration-300 ease-in-out ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-0.5 rounded-full border border-white/20 shadow-inner">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#fff200] shrink-0" />
            <p className="text-white text-[11px] sm:text-[12px] font-medium tracking-tight">
              <span className="font-bold text-[#fff200]">{currentName}</span>{" "}
              <span className="text-white/90">{currentAction}</span>
            </p>
          </div>
        </div>

        {/* Middle Row: Countdown Timer */}
        <div className="flex items-center justify-center gap-2 text-center">
          <Clock 
            className="w-3.5 h-3.5 text-[#fff200] animate-pulse shrink-0" 
            strokeWidth={2.5}
          />
          <p className="text-white text-[12px] font-bold tracking-tight">
            You have{" "}
            <span className="text-[#fff200] tabular-nums font-black text-[13px]">
              {formatTime(timeLeft)}
            </span>{" "}
            minutes left to unlock your Best Buy reward
          </p>
        </div>

        {/* Bottom Row: Subtext with decorative lines */}
        <div className="flex items-center gap-2">
          <div className="h-[1px] w-4 bg-[#fff200]/60"></div>
          <p className="text-[#fff200] text-[9px] uppercase tracking-[0.15em] font-extrabold">
            Complete the steps before access expires
          </p>
          <div className="h-[1px] w-4 bg-[#fff200]/60"></div>
        </div>
      </div>

      {/* Shimmering Bottom Border Accent */}
      <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-[#fff200] to-transparent w-full opacity-60 overflow-hidden">
        <div className="absolute inset-0 bg-white/40 animate-shine"></div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
