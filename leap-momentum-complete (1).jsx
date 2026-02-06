import React, { useState, useEffect } from 'react';
import { Trophy, Flame, Users, BookOpen, Mic, Home, Award, Library, User, ChevronRight, ArrowLeft, X, Play, Heart, Share2, Bookmark, Check, Calendar, TrendingUp, Star, Target, Zap, Clock, Bell, Settings, Menu, MessageSquare, Edit, Headphones, Book, Volume2, Plus } from 'lucide-react';

// Add scrollbar hide utility
const style = document.createElement('style');
style.textContent = `
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;
document.head.appendChild(style);

// Sample data
const SQUAD_MEMBERS = [
  { id: 1, name: "Alex Johnson", target: 8.5, avatar: "👨‍💼", isYou: true, xpToday: 950, streak: 7, active: true },
  { id: 2, name: "Sarah Lin", target: 7.5, avatar: "👩", xpToday: 1100, streak: 5, active: true },
  { id: 3, name: "Chen Wei", target: 7.0, avatar: "👨", xpToday: 780, streak: 3, active: true },
  { id: 4, name: "Elena Rossi", target: 8.0, avatar: "👩‍🦰", xpToday: 650, streak: 2, active: true },
  { id: 5, name: "Omar Malik", target: 7.5, avatar: "👨‍🦱", xpToday: 520, streak: 1, active: true },
  { id: 6, name: "Priya K.", target: 7.0, avatar: "👩‍💼", xpToday: 0, streak: 0, active: false },
  { id: 7, name: "Lucas Silva", target: 8.0, avatar: "👨‍🦲", xpToday: 140, streak: 1, active: true },
  { id: 8, name: "Sofia G.", target: 7.5, avatar: "👩‍🦳", xpToday: 0, streak: 0, active: false }
];

const SKILL_SNAPS = [
  {
    id: 1,
    type: "speaking",
    title: "Ace the Opening",
    description: "Master the first 30 seconds of your IELTS Speaking Part 1.",
    xp: 50,
    duration: 30,
    question: "Which phrase shows better fluency for Part 1?",
    options: [
      "I like it",
      "I'm particularly fond of it because...",
      "It's good",
      "Yes, I think so"
    ],
    correct: 1,
    hint: "Band 8+ speakers use complex phrases with reasons",
    bandLevel: "8.0+",
    badge: "TRENDING",
    videoUrl: "speaking-intro.mp4"
  },
  {
    id: 2,
    type: "vocabulary",
    title: "Synonym Mastery",
    description: "Stop using 'Very'. Use these 10 lexical resources instead.",
    xp: 30,
    duration: 45,
    question: "Replace 'very tired' with a Band 8 alternative",
    options: ["Extremely tired", "Exhausted", "So tired", "Really tired"],
    correct: 1,
    hint: "One word is always better than two",
    bandLevel: "7.5+",
    badge: "NEW"
  },
  {
    id: 3,
    type: "writing",
    title: "Logical Flow",
    description: "Connect your ideas like a Band 9.0 expert with PEEL.",
    xp: 60,
    duration: 60,
    question: "Which connector shows cause-effect best?",
    options: [
      "And then",
      "Consequently",
      "Also",
      "After that"
    ],
    correct: 1,
    hint: "Academic writing needs formal connectors",
    bandLevel: "8.5+"
  },
  {
    id: 4,
    type: "listening",
    title: "Map Question Hack",
    description: "Never lose marks on IELTS map questions again.",
    xp: 40,
    duration: 50,
    question: "The library is _____ the park",
    options: ["opposite to", "opposite", "in opposite", "opposite of"],
    correct: 1,
    hint: "'Opposite' doesn't need 'to' or 'of'",
    bandLevel: "7.0+"
  },
  {
    id: 5,
    type: "reading",
    title: "T/F/NG Mastery",
    description: "The #1 trick to never confuse False and Not Given",
    xp: 50,
    duration: 55,
    question: "If the passage says 'Some students prefer coffee', what is: 'All students prefer coffee'?",
    options: ["True", "False", "Not Given", "Cannot say"],
    correct: 1,
    hint: "'Some' contradicts 'All' = False",
    bandLevel: "7.5+"
  }
];

const LIBRARY_COURSES = [
  {
    id: 1,
    title: "IELTS Reading Mastery",
    lessons: 24,
    duration: "6 hours",
    progress: 65,
    level: "Intermediate",
    instructor: "Dr. Sarah Chen",
    topics: ["Skimming Techniques", "True/False/Not Given", "Matching Headings", "Summary Completion"]
  },
  {
    id: 2,
    title: "Speaking Band 8+ Blueprint",
    lessons: 18,
    duration: "4.5 hours",
    progress: 40,
    level: "Advanced",
    instructor: "James Mitchell",
    topics: ["Part 1 Fluency", "Part 2 Storytelling", "Part 3 Debates", "Idioms & Collocations"]
  },
  {
    id: 3,
    title: "Writing Task 2 Framework",
    lessons: 20,
    duration: "5 hours",
    progress: 80,
    level: "All Levels",
    instructor: "Prof. Emma Wilson",
    topics: ["Essay Structure", "PEEL Method", "Coherence & Cohesion", "Advanced Vocabulary"]
  },
  {
    id: 4,
    title: "Listening Accuracy Bootcamp",
    lessons: 15,
    duration: "3.5 hours",
    progress: 25,
    level: "Intermediate",
    instructor: "Michael Zhang",
    topics: ["Accent Recognition", "Note-taking Skills", "Map Questions", "Multiple Choice"]
  }
];

const WEEKLY_CONTESTS = [
  {
    id: 1,
    title: "Vocabulary Blitz",
    description: "Learn 50 Band 8+ words in 7 days",
    daysLeft: 3,
    participants: 2847,
    prize: "500 Bonus XP",
    type: "vocabulary",
    progress: 62
  },
  {
    id: 2,
    title: "Speaking Sprint",
    description: "Record 10 Part 2 responses this week",
    daysLeft: 5,
    participants: 1923,
    prize: "Expert Feedback",
    type: "speaking",
    progress: 40
  }
];

export default function LeapMomentumComplete() {
  const [screen, setScreen] = useState('splash'); // splash, onboarding, squadIntro, squadMatch, home, reel, quiz, dailyComplete, leaderboard, progress, library, courseDetail
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [targetBand, setTargetBand] = useState(7.5);
  const [examDate, setExamDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [timeline, setTimeline] = useState(60); // days
  const [weakAreas, setWeakAreas] = useState([]);
  const [dailyCommitment, setDailyCommitment] = useState('10-20 min');
  const [currentSnapIndex, setCurrentSnapIndex] = useState(0);
  const [completedSnaps, setCompletedSnaps] = useState([]);
  const [completedToday, setCompletedToday] = useState(2);
  const [dailyGoal, setDailyGoal] = useState(5);
  const [streak, setStreak] = useState(7);
  const [momentum, setMomentum] = useState(85);
  const [xp, setXp] = useState(450);
  const [focusTime, setFocusTime] = useState(12);
  const [quizActive, setQuizActive] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [navTab, setNavTab] = useState('home');
  const [reelPlaying, setReelPlaying] = useState(false);
  const [pokedMembers, setPokedMembers] = useState([]);
  const [showPokeToast, setShowPokeToast] = useState(false);
  const [pokeMessage, setPokeMessage] = useState('');
  const [joinedContests, setJoinedContests] = useState([]);
  const [showContestModal, setShowContestModal] = useState(false);
  const [selectedContest, setSelectedContest] = useState(null);

  const currentSnap = SKILL_SNAPS[currentSnapIndex];
  const sortedSquad = [...SQUAD_MEMBERS].sort((a, b) => b.xpToday - a.xpToday);
  const userRank = sortedSquad.findIndex(m => m.isYou) + 1;

  // Auto-play reel when entering reel screen
  useEffect(() => {
    if (screen === 'reel') {
      setReelPlaying(true);
    } else {
      setReelPlaying(false);
    }
  }, [screen]);

  const handlePoke = (member) => {
    if (pokedMembers.includes(member.id)) {
      setPokeMessage('You already poked this member today!');
      setShowPokeToast(true);
      setTimeout(() => setShowPokeToast(false), 3000);
      return;
    }

    setPokedMembers([...pokedMembers, member.id]);
    setPokeMessage(`👋 You poked ${member.name}! They'll get a notification.`);
    setShowPokeToast(true);
    setTimeout(() => setShowPokeToast(false), 3000);
  };

  const handleJoinContest = (contest) => {
    if (joinedContests.includes(contest.id)) {
      setPokeMessage('You are already enrolled in this contest!');
      setShowPokeToast(true);
      setTimeout(() => setShowPokeToast(false), 3000);
      return;
    }

    setSelectedContest(contest);
    setShowContestModal(true);
  };

  const confirmJoinContest = () => {
    if (selectedContest) {
      setJoinedContests([...joinedContests, selectedContest.id]);
      setPokeMessage(`🎯 Joined ${selectedContest.title}! Good luck!`);
      setShowPokeToast(true);
      setShowContestModal(false);
      setTimeout(() => setShowPokeToast(false), 3000);
    }
  };

  // Date formatting
  const formatDate = (date) => {
    if (!date) return "Select exam date";
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const getTypeColor = (type) => {
    const colors = {
      reading: 'from-blue-500 to-blue-600',
      listening: 'from-purple-500 to-purple-600',
      writing: 'from-green-500 to-green-600',
      speaking: 'from-orange-500 to-orange-600',
      vocabulary: 'from-pink-500 to-pink-600'
    };
    return colors[type] || 'from-gray-500 to-gray-600';
  };

  const getTypeIcon = (type) => {
    const icons = {
      reading: <Book className="w-5 h-5" />,
      listening: <Headphones className="w-5 h-5" />,
      writing: <Edit className="w-5 h-5" />,
      speaking: <Mic className="w-5 h-5" />,
      vocabulary: <BookOpen className="w-5 h-5" />
    };
    return icons[type] || <BookOpen className="w-5 h-5" />;
  };

  const handleAnswerSelect = (index) => {
    setSelectedAnswer(index);
    setShowResult(true);
    
    setTimeout(() => {
      if (index === currentSnap.correct) {
        setXp(prev => prev + currentSnap.xp);
        setCompletedSnaps(prev => [...prev, currentSnap.id]);
        setCompletedToday(prev => prev + 1);
        
        if (completedToday + 1 >= dailyGoal) {
          setTimeout(() => {
            setShowCelebration(true);
          }, 500);
        }
      }
      
      setTimeout(() => {
        if (currentSnapIndex < SKILL_SNAPS.length - 1) {
          setCurrentSnapIndex(prev => prev + 1);
          setSelectedAnswer(null);
          setShowResult(false);
          setQuizActive(false);
          setReelPlaying(false);
        } else {
          setScreen('home');
          setCurrentSnapIndex(0);
        }
      }, 1500);
    }, 1000);
  };

  // Splash Screen
  if (screen === 'splash') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-slate-900 to-purple-900 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Animated mesh gradient background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/40 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/40 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-cyan-500/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-indigo-500/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
        </div>

        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
            animation: 'grid-move 20s linear infinite'
          }}></div>
        </div>

        {/* Floating orbs */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                backgroundColor: i % 3 === 0 ? 'rgba(59, 130, 246, 0.6)' : i % 3 === 1 ? 'rgba(168, 85, 247, 0.6)' : 'rgba(34, 211, 238, 0.6)',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${8 + Math.random() * 10}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
                boxShadow: '0 0 20px currentColor'
              }}
            ></div>
          ))}
        </div>

        <div className="relative z-10 text-center space-y-10 animate-fade-in max-w-lg">
          {/* Premium logo section */}
          <div className="relative">
            {/* Outer glow ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl animate-ping-slow opacity-60"></div>
            </div>
            
            {/* Rotating ring */}
            <div className="absolute inset-0 flex items-center justify-center animate-spin-slow">
              <div className="w-40 h-40 rounded-full border-4 border-transparent border-t-blue-400 border-r-purple-400"></div>
            </div>
            
            {/* Main icon container */}
            <div className="relative mx-auto w-36 h-36 animate-float">
              {/* Glassmorphic background */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl"></div>
              
              {/* Inner gradient */}
              <div className="absolute inset-2 bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-3xl shadow-inner flex items-center justify-center">
                <Zap className="w-20 h-20 text-white drop-shadow-2xl animate-pulse" strokeWidth={2.5} />
              </div>
              
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-3xl animate-shimmer"></div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -top-2 -right-2 animate-bounce-slow">
              <div className="relative">
                <div className="absolute inset-0 bg-orange-500 rounded-full blur-xl opacity-70"></div>
                <div className="relative bg-gradient-to-br from-orange-500 to-orange-600 rounded-full w-14 h-14 flex items-center justify-center shadow-2xl border-2 border-white/30">
                  <Flame className="w-7 h-7 text-white drop-shadow-lg" />
                </div>
              </div>
            </div>

            {/* Orbiting particles */}
            <div className="absolute inset-0 animate-spin-slow" style={{animationDuration: '15s'}}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-4 h-4 bg-blue-400 rounded-full shadow-lg shadow-blue-400/50 animate-pulse"></div>
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                <div className="w-3 h-3 bg-purple-400 rounded-full shadow-lg shadow-purple-400/50 animate-pulse" style={{animationDelay: '0.5s'}}></div>
              </div>
            </div>
            
            <div className="absolute inset-0 animate-spin-slow" style={{animationDuration: '20s', animationDirection: 'reverse'}}>
              <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2">
                <div className="w-3 h-3 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50 animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
              <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2">
                <div className="w-4 h-4 bg-pink-400 rounded-full shadow-lg shadow-pink-400/50 animate-pulse" style={{animationDelay: '1.5s'}}></div>
              </div>
            </div>
          </div>
          
          {/* Brand name with premium typography */}
          <div className="space-y-6">
            <div className="relative">
              <h1 className="text-7xl font-black mb-2 animate-slide-up">
                <span className="bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent drop-shadow-2xl">
                  Leap
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-2xl">
                  Momentum
                </span>
              </h1>
              
              {/* Decorative underline */}
              <div className="flex items-center justify-center gap-3 mt-4 animate-slide-up" style={{animationDelay: '0.2s'}}>
                <div className="h-1 w-16 bg-gradient-to-r from-transparent via-blue-400 to-transparent rounded-full"></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <div className="h-1 w-16 bg-gradient-to-r from-transparent via-purple-400 to-transparent rounded-full"></div>
              </div>
            </div>

            {/* Tagline with glassmorphic background */}
            <div className="relative animate-slide-up" style={{animationDelay: '0.3s'}}>
              <div className="absolute inset-0 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10"></div>
              <div className="relative px-8 py-6">
                <p className="text-2xl font-bold text-transparent bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text mb-2">
                  15 minutes a day
                </p>
                <p className="text-3xl font-black text-transparent bg-gradient-to-r from-white to-blue-100 bg-clip-text">
                  One band higher
                </p>
              </div>
            </div>

            {/* Stats showcase */}
            <div className="grid grid-cols-3 gap-4 animate-slide-up" style={{animationDelay: '0.4s'}}>
              <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
                <div className="text-3xl font-bold text-blue-400">10K+</div>
                <div className="text-xs text-gray-300 mt-1">Students</div>
              </div>
              <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
                <div className="text-3xl font-bold text-purple-400">4.9★</div>
                <div className="text-xs text-gray-300 mt-1">Rating</div>
              </div>
              <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
                <div className="text-3xl font-bold text-pink-400">92%</div>
                <div className="text-xs text-gray-300 mt-1">Success</div>
              </div>
            </div>
          </div>

          {/* Premium CTA button */}
          <button
            onClick={() => setScreen('onboarding')}
            className="group relative w-full animate-slide-up overflow-hidden"
            style={{animationDelay: '0.5s'}}
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity"></div>
            
            {/* Button background */}
            <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-0.5">
              <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl px-12 py-5 group-hover:from-blue-500 group-hover:to-purple-600 transition-all">
                <span className="flex items-center justify-center gap-3 text-white font-bold text-xl">
                  <Zap className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  Start My Journey
                  <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </span>
              </div>
            </div>

            {/* Animated border */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute inset-0 rounded-2xl border-2 border-white/50 animate-pulse"></div>
            </div>
          </button>

          {/* Trust indicators */}
          <div className="flex items-center justify-center gap-8 text-sm animate-fade-in" style={{animationDelay: '0.6s'}}>
            <div className="flex items-center gap-2 text-blue-300">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Live Sessions</span>
            </div>
            <div className="flex items-center gap-2 text-purple-300">
              <Trophy className="w-4 h-4" />
              <span>Certified</span>
            </div>
            <div className="flex items-center gap-2 text-pink-300">
              <Users className="w-4 h-4" />
              <span>Community</span>
            </div>
          </div>
        </div>

        {/* Add premium animations */}
        <style>{`
          @keyframes float {
            0%, 100% { 
              transform: translateY(0) scale(1); 
            }
            50% { 
              transform: translateY(-20px) scale(1.05); 
            }
          }
          @keyframes fade-in {
            from { 
              opacity: 0; 
            }
            to { 
              opacity: 1; 
            }
          }
          @keyframes slide-up {
            from { 
              opacity: 0; 
              transform: translateY(30px); 
            }
            to { 
              opacity: 1; 
              transform: translateY(0); 
            }
          }
          @keyframes ping-slow {
            0%, 100% { 
              transform: scale(1); 
              opacity: 0.5; 
            }
            50% { 
              transform: scale(1.2); 
              opacity: 0.3; 
            }
          }
          @keyframes spin-slow {
            from { 
              transform: rotate(0deg); 
            }
            to { 
              transform: rotate(360deg); 
            }
          }
          @keyframes shimmer {
            0% { 
              transform: translateX(-100%); 
            }
            100% { 
              transform: translateX(100%); 
            }
          }
          @keyframes bounce-slow {
            0%, 100% { 
              transform: translateY(0); 
            }
            50% { 
              transform: translateY(-15px); 
            }
          }
          @keyframes grid-move {
            0% { 
              transform: translate(0, 0); 
            }
            100% { 
              transform: translate(50px, 50px); 
            }
          }
          .animate-float { 
            animation: float 6s ease-in-out infinite; 
          }
          .animate-fade-in { 
            animation: fade-in 1.2s ease-out forwards; 
          }
          .animate-slide-up { 
            animation: slide-up 1s ease-out forwards; 
            opacity: 0;
          }
          .animate-ping-slow { 
            animation: ping-slow 3s ease-in-out infinite; 
          }
          .animate-spin-slow { 
            animation: spin-slow 15s linear infinite; 
          }
          .animate-shimmer { 
            animation: shimmer 3s ease-in-out infinite; 
          }
          .animate-bounce-slow { 
            animation: bounce-slow 3s ease-in-out infinite; 
          }
        `}</style>
      </div>
    );
  }

  // Onboarding Flow
  if (screen === 'onboarding') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
        <div className="max-w-md mx-auto">
          {/* Progress */}
          <div className="mb-8">
            <button onClick={() => onboardingStep > 1 ? setOnboardingStep(prev => prev - 1) : setScreen('splash')} className="mb-4">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="text-center text-sm text-gray-400 mb-2">STEP {onboardingStep} OF 3</div>
            <div className="flex gap-2 justify-center mb-8">
              {[1,2,3].map(step => (
                <div key={step} className={`h-1 w-24 rounded-full transition-all ${step <= onboardingStep ? 'bg-blue-500' : 'bg-gray-700'}`} />
              ))}
            </div>
          </div>

          {onboardingStep === 1 && (
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-bold mb-3">What's your target?</h1>
                <p className="text-gray-400 text-lg">Everything adapts to your goal</p>
              </div>

              <div>
                <div className="text-blue-400 font-semibold mb-4 text-sm">TARGET BAND SCORE</div>
                <div className="grid grid-cols-4 gap-3">
                  {[6.5, 7.0, 7.5, 8.0].map(band => (
                    <button
                      key={band}
                      onClick={() => setTargetBand(band)}
                      className={`p-6 rounded-2xl font-bold text-2xl transition-all ${
                        targetBand === band 
                          ? 'bg-blue-500 text-white scale-105 shadow-lg shadow-blue-500/50' 
                          : 'bg-slate-800 text-gray-400 hover:bg-slate-700'
                      }`}
                    >
                      {band}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-blue-400 font-semibold mb-4 text-sm">EXAM DATE</div>
                <button
                  onClick={() => setShowDatePicker(true)}
                  className="w-full bg-slate-800 rounded-2xl p-5 flex items-center justify-between hover:bg-slate-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-500 rounded-lg p-3">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="text-sm text-gray-400">Target Exam Date</div>
                      <div className="font-semibold text-lg">{formatDate(examDate)}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400" />
                </button>

                {showDatePicker && (
                  <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6">
                    <div className="bg-slate-800 rounded-3xl p-6 w-full max-w-sm">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-lg">Select Exam Date</h3>
                        <button onClick={() => setShowDatePicker(false)}>
                          <X className="w-6 h-6" />
                        </button>
                      </div>
                      
                      <div className="space-y-3">
                        {[30, 60, 90].map(days => {
                          const date = new Date();
                          date.setDate(date.getDate() + days);
                          return (
                            <button
                              key={days}
                              onClick={() => {
                                setExamDate(date);
                                setTimeline(days);
                                setShowDatePicker(false);
                              }}
                              className="w-full bg-slate-700 hover:bg-slate-600 p-4 rounded-xl text-left transition-colors"
                            >
                              <div className="font-semibold">{formatDate(date)}</div>
                              <div className="text-sm text-gray-400">{days} days from now</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <div className="text-blue-400 font-semibold mb-4 text-sm">WEAK AREAS (OPTIONAL)</div>
                <div className="grid grid-cols-2 gap-3">
                  {['Listening', 'Reading', 'Writing', 'Speaking'].map(area => (
                    <button
                      key={area}
                      onClick={() => {
                        setWeakAreas(prev => 
                          prev.includes(area) 
                            ? prev.filter(a => a !== area)
                            : [...prev, area]
                        );
                      }}
                      className={`p-4 rounded-xl font-semibold transition-all ${
                        weakAreas.includes(area)
                          ? 'bg-orange-500 text-white'
                          : 'bg-slate-800 text-gray-400 hover:bg-slate-700'
                      }`}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setOnboardingStep(2)}
                disabled={!examDate}
                className={`w-full font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all ${
                  examDate
                    ? 'bg-blue-500 hover:bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                }`}
              >
                Continue <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {onboardingStep === 2 && (
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-bold mb-3">Daily commitment</h1>
                <p className="text-gray-400 text-lg">Your plan adapts as you improve</p>
              </div>

              <div className="space-y-3">
                {[
                  { time: '5-10 min', desc: 'Light prep', emoji: '☕' },
                  { time: '10-20 min', desc: 'Steady progress', emoji: '🎯' },
                  { time: '20-30 min', desc: 'Intensive boost', emoji: '🚀' },
                  { time: 'Flexible', desc: 'Adaptive schedule', emoji: '⚡' }
                ].map(option => (
                  <button
                    key={option.time}
                    onClick={() => setDailyCommitment(option.time)}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all ${
                      dailyCommitment === option.time 
                        ? 'border-blue-500 bg-blue-500/10' 
                        : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{option.emoji}</span>
                      <div className="flex-1">
                        <div className="font-semibold text-lg">{option.time}</div>
                        <div className="text-sm text-gray-400">{option.desc}</div>
                      </div>
                      {dailyCommitment === option.time && (
                        <Check className="w-6 h-6 text-blue-500" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setOnboardingStep(3)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2"
              >
                Continue <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {onboardingStep === 3 && (
            <div className="text-center space-y-8">
              <div className="w-24 h-24 bg-blue-500 rounded-full mx-auto flex items-center justify-center animate-pulse">
                <Users className="w-12 h-12" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-3">Finding your Battle Squad...</h2>
                <p className="text-gray-400">Matching you with learners who share your goals</p>
              </div>
              <div className="flex justify-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
              </div>
              {setTimeout(() => setScreen('squadIntro'), 2000)}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Squad Introduction
  if (screen === 'squadIntro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white p-6">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-12 pt-8">
            <div className="inline-block bg-blue-500/20 backdrop-blur px-4 py-2 rounded-full mb-4">
              <span className="text-blue-400 font-bold text-sm">SEASON 12</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">You're not preparing alone</h1>
            <p className="text-gray-300 text-lg">Battle Squads create accountability through friendly competition</p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur rounded-3xl p-8 mb-8 border border-white/10">
            <h3 className="font-bold text-xl mb-6 text-center">How It Works</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-blue-500 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold mb-1">8-Person Squads</div>
                  <div className="text-sm text-gray-400">Matched by exam date and target band</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-orange-500 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold mb-1">Weekly Challenges</div>
                  <div className="text-sm text-gray-400">Compete on daily snaps and XP earned</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-green-500 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold mb-1">Social Motivation</div>
                  <div className="text-sm text-gray-400">See real-time progress, poke inactive members</div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setScreen('squadMatch')}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2"
          >
            Meet My Squad <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  // Squad Match Screen
  if (screen === 'squadMatch') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white p-6">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-8">
            <button onClick={() => setScreen('squadIntro')} className="bg-slate-800 rounded-full p-3">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="text-center">
              <div className="text-sm text-blue-400 font-semibold">SEASON 12</div>
              <div className="text-lg font-bold">Battle Squad</div>
            </div>
            <button className="bg-slate-800 rounded-full p-3">
              <Share2 className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-3">Meet Your Squad</h1>
            <p className="text-gray-300">You've been matched with 7 other learners aiming for the top</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {SQUAD_MEMBERS.map(member => (
              <div
                key={member.id}
                className={`rounded-3xl p-6 text-center transition-all hover:scale-105 ${
                  member.isYou 
                    ? 'bg-gradient-to-br from-blue-600 to-blue-700 border-2 border-blue-400 shadow-lg shadow-blue-500/50' 
                    : 'bg-slate-800/50 backdrop-blur'
                }`}
              >
                <div className="text-6xl mb-3">{member.avatar}</div>
                {member.isYou && (
                  <div className="bg-blue-400 text-blue-900 text-xs font-bold px-3 py-1 rounded-full inline-block mb-2">
                    YOU
                  </div>
                )}
                <div className="font-semibold mb-1">{member.name}</div>
                <div className="text-sm text-gray-300">Target {member.target}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              setScreen('home');
              setNavTab('home');
            }}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5" />
            UNLOCK DAY 1 DAILIES
          </button>

          <p className="text-center text-sm text-gray-400 mt-4">Your journey begins now 🚀</p>
        </div>
      </div>
    );
  }

  // Daily Completion Celebration
  if (showCelebration) {
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-6">
        <div className="bg-slate-900 rounded-3xl max-w-md w-full p-8 relative overflow-hidden">
          {/* Confetti effect */}
          <div className="absolute top-10 left-10 w-4 h-4 rounded-full bg-blue-500 animate-bounce"></div>
          <div className="absolute top-20 right-20 w-3 h-3 rotate-45 bg-orange-500 animate-ping"></div>
          <div className="absolute bottom-10 left-1/4 w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>

          <button onClick={() => setShowCelebration(false)} className="absolute top-4 right-4 text-gray-400">
            <X className="w-6 h-6" />
          </button>

          <div className="text-center mb-8">
            <div className="w-32 h-32 mx-auto mb-6 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
              <div className="absolute inset-2 bg-slate-900 rounded-full flex items-center justify-center">
                <Trophy className="w-16 h-16 text-yellow-500" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-3">Daily Goal Reached!</h2>
            <p className="text-gray-400">Outstanding progress! You're getting closer to Band {targetBand}</p>
          </div>

          <div className="space-y-3 mb-8">
            <div className="flex items-center justify-between p-4 bg-slate-800 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-500 rounded-full p-3">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-semibold">EXPERIENCE</div>
                  <div className="font-bold">+150 XP Earned</div>
                </div>
              </div>
              <div className="bg-green-500 text-xs font-bold px-2 py-1 rounded">NEW LEVEL!</div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-800 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500 rounded-full p-3">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-semibold">MOMENTUM</div>
                  <div className="font-bold">+5% Efficiency</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-orange-500/10 rounded-xl border border-orange-500/30">
              <div className="flex items-center gap-3">
                <div className="bg-orange-500 rounded-full p-3">
                  <Flame className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs text-orange-400 font-semibold">UNSTOPPABLE</div>
                  <div className="font-bold">{streak} Day Streak!</div>
                </div>
              </div>
              <div className="flex gap-1">
                {[...Array(streak)].map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-orange-500"></div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => setShowCelebration(false)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-full"
            >
              Continue
            </button>
            <button className="w-full flex items-center justify-center gap-2 text-gray-400 font-semibold py-3 rounded-full hover:bg-white/5">
              <Share2 className="w-5 h-5" />
              Share Progress
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Bottom Navigation
  const BottomNav = () => (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-t border-gray-800 h-20">
      <div className="max-w-md mx-auto flex items-center justify-between relative px-4 h-full">
        <button
          onClick={() => { setNavTab('home'); setScreen('home'); }}
          className={`flex flex-col items-center gap-1 w-16 ${navTab === 'home' ? 'text-blue-500' : 'text-gray-400'}`}
        >
          <Home className="w-6 h-6" fill={navTab === 'home' ? 'currentColor' : 'none'} />
          <span className="text-[10px] font-bold">HOME</span>
        </button>

        <button
          onClick={() => { setNavTab('rank'); setScreen('leaderboard'); }}
          className={`flex flex-col items-center gap-1 w-16 ${navTab === 'rank' ? 'text-blue-500' : 'text-gray-400'}`}
        >
          <Trophy className="w-6 h-6" fill={navTab === 'rank' ? 'currentColor' : 'none'} />
          <span className="text-[10px] font-bold">RANK</span>
        </button>

        <div className="relative -top-6">
          <div className="bg-black/80 backdrop-blur-xl p-2 rounded-full border border-white/10">
            <button
              onClick={() => setScreen('reel')}
              className="size-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/40 active:scale-90 transition-transform"
            >
              <Play className="w-7 h-7 text-white fill-white ml-1" />
            </button>
          </div>
        </div>

        <button
          onClick={() => { setNavTab('library'); setScreen('library'); }}
          className={`flex flex-col items-center gap-1 w-16 ${navTab === 'library' ? 'text-blue-500' : 'text-gray-400'}`}
        >
          <Library className="w-6 h-6" />
          <span className="text-[10px] font-bold">LIBRARY</span>
        </button>

        <button
          onClick={() => { setNavTab('profile'); setScreen('progress'); }}
          className={`flex flex-col items-center gap-1 w-16 ${navTab === 'profile' ? 'text-blue-500' : 'text-gray-400'}`}
        >
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold">PROFILE</span>
        </button>
      </div>
    </nav>
  );

  // Home Screen - Momentum Feed
  if (screen === 'home') {
    const progressPercent = (completedToday / dailyGoal) * 100;

    return (
      <div className="min-h-screen bg-black text-white pb-24">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="sticky top-0 z-40 bg-black/90 backdrop-blur-xl p-4 border-b border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500 rounded-2xl p-2">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl font-bold">Leap Momentum</div>
                  <div className="text-xs text-blue-400">PREMIUM PREP</div>
                </div>
              </div>
              <div className="bg-slate-900 rounded-full px-4 py-2 flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="font-bold text-sm">{streak} DAY STREAK</span>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-900 rounded-2xl p-3">
                <div className="text-[9px] text-gray-400 mb-1 font-bold uppercase tracking-wider">Momentum</div>
                <div className="text-xl font-bold mb-1">{momentum}<span className="text-xs text-gray-400">/100</span></div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                  <div className="bg-blue-500 h-1.5 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{width: `${momentum}%`}}></div>
                </div>
              </div>
              <div className="bg-slate-900 rounded-2xl p-3">
                <div className="text-[9px] text-gray-400 mb-1 font-bold uppercase tracking-wider">Focus Time</div>
                <div className="text-xl font-bold mb-1">{focusTime}<span className="text-xs">M</span></div>
                <div className="text-[10px] text-green-400 font-bold flex items-center gap-1">
                  <span className="w-1 h-1 bg-green-400 rounded-full animate-pulse"></span>
                  +2M TODAY
                </div>
              </div>
              <div className="bg-slate-900 rounded-2xl p-3">
                <div className="text-[9px] text-gray-400 mb-1 font-bold uppercase tracking-wider">XP Earned</div>
                <div className="text-xl font-bold mb-1">{xp} <Trophy className="w-3 h-3 inline text-blue-400" /></div>
                <div className="text-[10px] text-blue-400 font-bold">TOP 5% GLC</div>
              </div>
            </div>
          </div>

          {/* Daily Mission Card */}
          <div className="p-4">
            <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-3xl p-6 border border-blue-500/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">Today's Mission</h3>
                <div className="bg-blue-500 rounded-full px-3 py-1 text-xs font-bold">
                  {completedToday}/{dailyGoal}
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Daily Progress</span>
                  <span className="text-blue-400 font-bold">{Math.round(progressPercent)}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-blue-400 h-2 rounded-full transition-all duration-500"
                    style={{width: `${progressPercent}%`}}
                  ></div>
                </div>
              </div>

              <div className="flex gap-2 mb-4">
                {[...Array(dailyGoal)].map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-1.5 rounded-full ${
                      i < completedToday ? 'bg-blue-500' : 'bg-slate-700'
                    }`}
                  ></div>
                ))}
              </div>

              <button
                onClick={() => setScreen('reel')}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5 fill-white" />
                {completedToday === 0 ? 'Start Learning' : 'Continue'}
              </button>
            </div>
          </div>

          {/* Battle Squad Snapshot */}
          <div className="px-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Battle Squad</h3>
              <button 
                onClick={() => {
                  setScreen('leaderboard');
                  setNavTab('rank');
                }}
                className="text-blue-400 text-sm font-semibold hover:text-blue-300 transition-colors"
              >
                View All →
              </button>
            </div>

            <div 
              onClick={() => {
                setScreen('leaderboard');
                setNavTab('rank');
              }}
              className="bg-slate-900 rounded-2xl p-4 cursor-pointer hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm text-gray-400">Your Rank</div>
                  <div className="text-2xl font-bold text-blue-400">#{userRank}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">Squad XP Today</div>
                  <div className="text-2xl font-bold">{sortedSquad.reduce((sum, m) => sum + m.xpToday, 0)}</div>
                </div>
              </div>

              <div className="flex gap-2 mb-3">
                {sortedSquad.slice(0, 4).map(member => (
                  <div key={member.id} className={`flex-1 text-center ${member.isYou ? 'opacity-100' : 'opacity-50'}`}>
                    <div className="text-3xl mb-1">{member.avatar}</div>
                    <div className="text-xs text-gray-400">{member.xpToday} XP</div>
                  </div>
                ))}
              </div>

              <div className="text-center text-sm text-gray-400">
                {sortedSquad.filter(m => m.active).length}/8 active today
              </div>
            </div>
          </div>

          {/* Weekly Contests */}
          <div className="px-4 mb-6">
            <h3 className="font-bold text-lg mb-4">Weekly Contests</h3>
            <div className="space-y-3">
              {WEEKLY_CONTESTS.map(contest => (
                <div key={contest.id} className="bg-slate-900 rounded-2xl p-4 border border-slate-700 hover:border-blue-500/50 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-bold mb-1">{contest.title}</h4>
                      <p className="text-sm text-gray-400">{contest.description}</p>
                    </div>
                    <div className="bg-blue-500/20 text-blue-400 text-xs font-bold px-2 py-1 rounded">
                      {contest.daysLeft}D LEFT
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-400">{contest.participants.toLocaleString()} joined</span>
                    <span className="text-xs text-orange-400 font-bold">{contest.prize}</span>
                  </div>

                  <div className="w-full bg-slate-700 rounded-full h-2 mb-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                      style={{width: `${contest.progress}%`}}
                    ></div>
                  </div>

                  <button 
                    onClick={() => handleJoinContest(contest)}
                    disabled={joinedContests.includes(contest.id)}
                    className={`w-full font-bold py-2 rounded-lg text-sm transition-all ${
                      joinedContests.includes(contest.id)
                        ? 'bg-green-500/20 text-green-400 border-2 border-green-500/50 cursor-default'
                        : 'bg-blue-500 hover:bg-blue-600 text-white'
                    }`}
                  >
                    {joinedContests.includes(contest.id) ? (
                      <span className="flex items-center justify-center gap-2">
                        <Check className="w-4 h-4" />
                        Enrolled
                      </span>
                    ) : (
                      'Join Contest'
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Contest Modal */}
          {showContestModal && selectedContest && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6">
              <div className="bg-slate-900 rounded-3xl max-w-md w-full p-6 border border-gray-800 relative overflow-hidden">
                {/* Background glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
                
                <div className="relative z-10">
                  <button onClick={() => setShowContestModal(false)} className="absolute top-0 right-0 text-gray-400 hover:text-white">
                    <X className="w-6 h-6" />
                  </button>

                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Trophy className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{selectedContest.title}</h3>
                    <p className="text-gray-400">{selectedContest.description}</p>
                  </div>

                  <div className="bg-slate-800 rounded-2xl p-4 mb-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Duration</span>
                      <span className="font-semibold">{selectedContest.daysLeft} days left</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Participants</span>
                      <span className="font-semibold">{selectedContest.participants.toLocaleString()} joined</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Prize</span>
                      <span className="font-semibold text-orange-400">{selectedContest.prize}</span>
                    </div>
                  </div>

                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
                    <div className="flex items-start gap-3">
                      <Zap className="w-5 h-5 text-blue-400 mt-0.5" />
                      <div className="text-sm text-gray-300">
                        Join now and compete with thousands of IELTS learners. Complete daily challenges to climb the leaderboard!
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => setShowContestModal(false)}
                      className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition-colors"
                    >
                      Maybe Later
                    </button>
                    <button 
                      onClick={confirmJoinContest}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-500/30"
                    >
                      Join Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <BottomNav />
      </div>
    );
  }

  // Reel/Snap Screen
  if (screen === 'reel') {
    return (
      <div className="min-h-screen bg-black text-white relative overflow-hidden">
        {/* Poke Toast Notification */}
        {showPokeToast && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-800 text-white px-6 py-3 rounded-full shadow-xl animate-bounce border border-white/20">
            {pokeMessage}
          </div>
        )}

        {/* Scrollable Reels Container */}
        <div className="max-w-md mx-auto h-screen overflow-y-scroll snap-y snap-mandatory scrollbar-hide">
          {SKILL_SNAPS.map((snap, snapIdx) => (
            <div key={snap.id} className="h-screen snap-start snap-always flex flex-col relative">
              {/* Background gradient per snap type */}
              <div className={`absolute inset-0 bg-gradient-to-br ${getTypeColor(snap.type)} opacity-20`}></div>

              {/* Header */}
              <div className="relative z-10 p-4 flex items-center justify-between">
                <button 
                  onClick={() => setScreen('home')} 
                  className="bg-black/50 backdrop-blur rounded-full p-2"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-2 bg-black/50 backdrop-blur rounded-full px-4 py-2">
                  {getTypeIcon(snap.type)}
                  <span className="text-sm font-semibold uppercase">{snap.type}</span>
                </div>
                <div className="relative flex items-center justify-center w-14 h-14 bg-black/50 backdrop-blur rounded-full">
                  <svg className="absolute inset-0 w-14 h-14 -rotate-90">
                    <circle
                      className="stroke-white/20"
                      cx="28"
                      cy="28"
                      r="24"
                      fill="transparent"
                      strokeWidth="3"
                    />
                    <circle
                      className="stroke-blue-500 transition-all duration-1000"
                      cx="28"
                      cy="28"
                      r="24"
                      fill="transparent"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="150"
                      strokeDashoffset={currentSnapIndex === snapIdx ? "37" : "150"}
                    />
                  </svg>
                  <span className="text-sm font-bold">{snap.duration}</span>
                </div>
              </div>

              {/* Content Area */}
              <div className="flex-1 relative">
                {!quizActive || currentSnapIndex !== snapIdx ? (
                  <div className="h-full flex items-center justify-center p-6 relative">
                    {/* Dummy Video Content */}
                    {currentSnapIndex === snapIdx && reelPlaying ? (
                      <div className="relative w-full max-w-sm">
                        {/* Video Player Simulation */}
                        <div className="relative aspect-[9/16] bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl overflow-hidden border-2 border-white/10 shadow-2xl">
                          {/* Video background based on type */}
                          <div className={`absolute inset-0 bg-gradient-to-br ${getTypeColor(snap.type)} opacity-40`}></div>

                          {/* Play state indicator */}
                          <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 animate-pulse z-10">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            LIVE
                          </div>

                          {/* Simulated video content based on snap type */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                            {snap.type === 'speaking' && (
                              <div className="text-center space-y-6 w-full">
                                <div className="text-7xl animate-bounce mb-4">🗣️</div>
                                <div className="bg-black/60 backdrop-blur rounded-2xl p-6">
                                  <div className="text-sm text-blue-300 mb-2 uppercase tracking-wider">Speaking Part 1</div>
                                  <div className="text-2xl font-bold mb-4">Fluency Tip #1</div>
                                  <div className="text-left space-y-3">
                                    <div className="flex items-start gap-3">
                                      <div className="bg-red-500 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">✗</div>
                                      <div className="text-sm text-gray-300">"I like it"</div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                      <div className="bg-green-500 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">✓</div>
                                      <div className="text-sm font-semibold">"I'm particularly fond of it because..."</div>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center justify-center gap-2">
                                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
                                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" style={{animationDelay: '0.2s'}}></div>
                                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" style={{animationDelay: '0.4s'}}></div>
                                </div>
                              </div>
                            )}

                            {snap.type === 'vocabulary' && (
                              <div className="text-center space-y-6 w-full">
                                <div className="text-7xl animate-bounce mb-4">📚</div>
                                <div className="bg-black/60 backdrop-blur rounded-2xl p-6">
                                  <div className="text-sm text-purple-300 mb-2 uppercase tracking-wider">Vocabulary Upgrade</div>
                                  <div className="text-3xl font-bold mb-6">VERY = ❌</div>
                                  <div className="grid grid-cols-2 gap-3">
                                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl">
                                      <div className="text-xs text-blue-200">Very tired</div>
                                      <div className="text-lg font-bold">Exhausted</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl">
                                      <div className="text-xs text-purple-200">Very important</div>
                                      <div className="text-lg font-bold">Crucial</div>
                                    </div>
                                  </div>
                                </div>
                                <div className="text-sm text-gray-300">Band 8+ vocabulary in action! ⭐</div>
                              </div>
                            )}

                            {snap.type === 'writing' && (
                              <div className="text-center space-y-6 w-full">
                                <div className="text-7xl animate-bounce mb-4">✍️</div>
                                <div className="bg-black/60 backdrop-blur rounded-2xl p-6">
                                  <div className="text-sm text-green-300 mb-2 uppercase tracking-wider">Writing Tip</div>
                                  <div className="text-2xl font-bold mb-4">PEEL Structure</div>
                                  <div className="space-y-2 text-left">
                                    <div className="flex items-center gap-2">
                                      <div className="bg-blue-500 w-8 h-8 rounded flex items-center justify-center font-bold">P</div>
                                      <div className="text-sm">Point</div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <div className="bg-purple-500 w-8 h-8 rounded flex items-center justify-center font-bold">E</div>
                                      <div className="text-sm">Evidence</div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <div className="bg-green-500 w-8 h-8 rounded flex items-center justify-center font-bold">E</div>
                                      <div className="text-sm">Explain</div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <div className="bg-orange-500 w-8 h-8 rounded flex items-center justify-center font-bold">L</div>
                                      <div className="text-sm">Link</div>
                                    </div>
                                  </div>
                                </div>
                                <div className="text-sm text-gray-300">Band 9.0 structure! 🎯</div>
                              </div>
                            )}

                            {snap.type === 'listening' && (
                              <div className="text-center space-y-6 w-full">
                                <div className="text-7xl animate-bounce mb-4">🎧</div>
                                <div className="bg-black/60 backdrop-blur rounded-2xl p-6">
                                  <div className="text-sm text-orange-300 mb-2 uppercase tracking-wider">Listening Practice</div>
                                  <div className="text-2xl font-bold mb-4">Map Question Hack</div>
                                  <div className="relative w-full h-40 bg-slate-700 rounded-xl mb-4 overflow-hidden">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                      <div className="grid grid-cols-3 gap-2 w-full p-4">
                                        <div className="bg-blue-500 h-12 rounded flex items-center justify-center text-xs">Park</div>
                                        <div className="bg-green-500 h-12 rounded flex items-center justify-center text-xs font-bold">Library</div>
                                        <div className="bg-purple-500 h-12 rounded flex items-center justify-center text-xs">Cafe</div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="text-sm">"The library is <span className="text-green-400 font-bold">opposite</span> the park"</div>
                                </div>
                                <div className="text-sm text-gray-300">Never lose marks here! ✓</div>
                              </div>
                            )}

                            {snap.type === 'reading' && (
                              <div className="text-center space-y-6 w-full">
                                <div className="text-7xl animate-bounce mb-4">📖</div>
                                <div className="bg-black/60 backdrop-blur rounded-2xl p-6">
                                  <div className="text-sm text-blue-300 mb-2 uppercase tracking-wider">Reading Strategy</div>
                                  <div className="text-2xl font-bold mb-4">True/False/Not Given</div>
                                  <div className="space-y-3 text-sm text-left">
                                    <div className="bg-green-500/20 p-3 rounded-lg border border-green-500">
                                      <div className="font-bold text-green-400 mb-1">TRUE</div>
                                      <div className="text-xs">Statement matches passage</div>
                                    </div>
                                    <div className="bg-red-500/20 p-3 rounded-lg border border-red-500">
                                      <div className="font-bold text-red-400 mb-1">FALSE</div>
                                      <div className="text-xs">Statement contradicts passage</div>
                                    </div>
                                    <div className="bg-gray-500/20 p-3 rounded-lg border border-gray-500">
                                      <div className="font-bold text-gray-400 mb-1">NOT GIVEN</div>
                                      <div className="text-xs">Not mentioned in passage</div>
                                    </div>
                                  </div>
                                </div>
                                <div className="text-sm text-gray-300">Master this = Band 7.5+ 🌟</div>
                              </div>
                            )}
                          </div>

                          {/* Subtitle overlay */}
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-6">
                            <p className="text-center text-sm leading-relaxed font-medium">
                              {snap.description}
                            </p>
                          </div>

                          {/* Pause/Play overlay on click */}
                          <button
                            onClick={() => setReelPlaying(false)}
                            className="absolute inset-0 flex items-center justify-center group"
                          >
                            <div className="bg-black/30 rounded-full p-4 opacity-0 group-active:opacity-100 transition-opacity">
                              <Play className="w-12 h-12 fill-white" />
                            </div>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative z-10 text-center w-full max-w-lg">
                        {/* Play Button */}
                        <div 
                          className="bg-white/20 backdrop-blur rounded-full w-20 h-20 mx-auto flex items-center justify-center mb-6 cursor-pointer hover:scale-110 transition-transform"
                          onClick={() => {
                            setCurrentSnapIndex(snapIdx);
                            setReelPlaying(true);
                          }}
                        >
                          <Play className="w-10 h-10 fill-white ml-1" />
                        </div>

                        {/* Content Card */}
                        <div className="bg-black/60 backdrop-blur-xl rounded-3xl p-6 mb-6">
                          <div className="flex items-center gap-2 mb-4 justify-center flex-wrap">
                            <span className={`bg-gradient-to-r ${getTypeColor(snap.type)} text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider`}>
                              {snap.type}
                            </span>
                            <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                              +{snap.xp} XP
                            </span>
                            {snap.badge && (
                              <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full uppercase">
                                {snap.badge}
                              </span>
                            )}
                          </div>

                          <h2 className="text-3xl font-bold mb-3">{snap.title}</h2>
                          <p className="text-gray-300 mb-4">{snap.description}</p>
                          
                          <div className="flex gap-2 justify-center">
                            <span className="bg-blue-600 text-xs font-bold px-3 py-1 rounded-full">
                              BAND {snap.bandLevel}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setCurrentSnapIndex(snapIdx);
                            setQuizActive(true);
                          }}
                          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2"
                        >
                          <Zap className="w-5 h-5" />
                          Start Challenge
                        </button>
                      </div>
                    )}

                    {/* Side indicators */}
                    <div className="absolute right-4 bottom-32 flex flex-col gap-4 z-20">
                      <button className="text-center group">
                        <div className="bg-slate-900/80 backdrop-blur rounded-full w-12 h-12 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                          <Heart className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-xs font-semibold">1.2k</div>
                      </button>
                      <button className="text-center group">
                        <div className="bg-slate-900/80 backdrop-blur rounded-full w-12 h-12 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                          <MessageSquare className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-xs font-semibold">84</div>
                      </button>
                      <button className="text-center group">
                        <div className="bg-slate-900/80 backdrop-blur rounded-full w-12 h-12 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                          <Bookmark className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-xs font-semibold">450</div>
                      </button>
                      <button className="text-center group">
                        <div className="bg-slate-900/80 backdrop-blur rounded-full w-12 h-12 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                          <Share2 className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-xs font-semibold">120</div>
                      </button>
                    </div>
                  </div>
                ) : currentSnapIndex === snapIdx ? (
                  <div className="h-full p-6 flex flex-col justify-center">
                    <div className="bg-slate-900/95 backdrop-blur rounded-3xl p-6 max-w-lg mx-auto w-full">
                      {/* Quiz Header */}
                      <div className="flex items-center justify-between mb-6">
                        <button onClick={() => setQuizActive(false)} className="text-gray-400 hover:text-white">
                          <X className="w-6 h-6" />
                        </button>
                        <div className="bg-slate-800 rounded-full px-4 py-2 flex items-center gap-2">
                          <Trophy className="w-4 h-4 text-blue-400" />
                          <span className="font-bold text-blue-400">{snap.xp} XP</span>
                        </div>
                      </div>

                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-bold">{snap.title}</div>
                          <div className="text-sm text-blue-400">1 of 3</div>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full transition-all" style={{width: '33%'}}></div>
                        </div>
                      </div>

                      {/* Question */}
                      <h3 className="text-xl font-bold mb-6">{snap.question}</h3>

                      {/* Options */}
                      <div className="space-y-3 mb-6">
                        {snap.options.map((option, idx) => {
                          const isSelected = selectedAnswer === idx;
                          const isCorrect = idx === snap.correct;
                          const showFeedback = showResult && isSelected;

                          return (
                            <button
                              key={idx}
                              onClick={() => !showResult && handleAnswerSelect(idx)}
                              disabled={showResult}
                              className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                                showFeedback && isCorrect
                                  ? 'border-green-500 bg-green-500/20'
                                  : showFeedback && !isCorrect
                                  ? 'border-red-500 bg-red-500/20'
                                  : isSelected
                                  ? 'border-blue-500 bg-blue-500/10'
                                  : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className="font-semibold">{option}</div>
                                  {showFeedback && (
                                    <div className={`text-sm mt-1 font-bold ${
                                      isCorrect ? 'text-green-400' : 'text-red-400'
                                    }`}>
                                      {isCorrect ? `CORRECT! +${snap.xp} XP` : 'INCORRECT'}
                                    </div>
                                  )}
                                </div>
                                {showFeedback && (
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                    isCorrect ? 'bg-green-500' : 'bg-red-500'
                                  }`}>
                                    {isCorrect ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                                  </div>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {!showResult && (
                        <button
                          onClick={() => selectedAnswer !== null && handleAnswerSelect(selectedAnswer)}
                          disabled={selectedAnswer === null}
                          className={`w-full text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 ${
                            selectedAnswer !== null
                              ? 'bg-blue-500 hover:bg-blue-600'
                              : 'bg-gray-700 cursor-not-allowed'
                          }`}
                        >
                          Continue <ChevronRight className="w-5 h-5" />
                        </button>
                      )}

                      <div className="text-center text-sm text-gray-400 mt-4">
                        💡 Hint: {snap.hint}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Scroll indicator */}
              <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20">
                {SKILL_SNAPS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSnapIndex(idx)}
                    className={`h-1 rounded-full transition-all ${
                      idx === snapIdx ? 'w-8 bg-blue-400' : 'w-1 bg-gray-600 hover:bg-gray-500'
                    }`}
                  ></button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 text-white/50 text-xs animate-bounce pointer-events-none">
          Swipe up for next lesson
        </div>
      </div>
    );
  }

  // Leaderboard Screen
  if (screen === 'leaderboard') {
    return (
      <div className="min-h-screen bg-slate-900 text-white pb-24">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <header className="sticky top-0 z-20 bg-slate-900/90 backdrop-blur-md px-6 pt-12 pb-4">
            <div className="flex items-center justify-between mb-6">
              <button onClick={() => setScreen('home')} className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-lg font-bold">Squad Leaderboard</h1>
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full uppercase">IELTS Elites</span>
                <div className="flex items-center gap-1 text-gray-400 text-xs">
                  <Clock className="w-4 h-4" />
                  <span>Resets in 14h 22m</span>
                </div>
              </div>
              <h2 className="text-2xl font-bold mt-2">Daily Rankings</h2>
            </div>
          </header>

          {/* Leaderboard List */}
          <main className="px-4 py-2 space-y-3">
            {sortedSquad.map((member, idx) => {
              const rank = idx + 1;
              const isUser = member.isYou;
              const isGhost = !member.active;

              return (
                <div
                  key={member.id}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                    isUser
                      ? 'bg-blue-500/20 border-2 border-blue-500 ring-4 ring-blue-500/20'
                      : isGhost
                      ? 'bg-white/5 border border-dashed border-slate-700 opacity-60'
                      : 'bg-slate-800/50 border border-slate-700/50'
                  }`}
                >
                  {/* Rank */}
                  <div className="w-8 text-center flex flex-col items-center">
                    {rank <= 3 ? (
                      <>
                        <Award className={`w-5 h-5 ${rank === 1 ? 'text-yellow-500' : rank === 2 ? 'text-gray-400' : 'text-orange-600'} fill-current`} />
                        <span className={`text-xs font-bold ${rank === 1 ? 'text-yellow-500' : rank === 2 ? 'text-gray-400' : 'text-orange-600'}`}>{rank}</span>
                      </>
                    ) : (
                      <span className="text-sm font-bold text-gray-400">{rank}</span>
                    )}
                  </div>

                  {/* Avatar */}
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl border-2 ${
                    isUser ? 'border-blue-500' : rank === 1 ? 'border-yellow-500' : 'border-slate-600'
                  } ${isGhost ? 'grayscale' : ''}`}>
                    {member.avatar}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-base truncate">{isUser ? 'You' : member.name}</h3>
                      {isUser && (
                        <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">ME</span>
                      )}
                      {isGhost && (
                        <div className="flex items-center gap-1 bg-slate-700 px-2 py-0.5 rounded-full">
                          <span className="text-[10px] font-bold uppercase">Ghost</span>
                        </div>
                      )}
                    </div>
                    <p className={`text-sm font-semibold ${isUser ? 'text-blue-400' : isGhost ? 'text-gray-500' : 'text-gray-400'}`}>
                      {member.xpToday} XP Today
                    </p>
                  </div>

                  {/* Action */}
                  <button 
                    onClick={() => handlePoke(member)}
                    disabled={pokedMembers.includes(member.id)}
                    className={`w-10 h-10 flex items-center justify-center rounded-full transition-all ${
                      isGhost
                        ? 'bg-blue-500 text-white shadow-lg hover:scale-110'
                        : pokedMembers.includes(member.id)
                        ? 'bg-slate-600 text-gray-500 cursor-not-allowed'
                        : 'bg-slate-700 text-gray-400 hover:bg-blue-500 hover:text-white hover:scale-110'
                    }`}
                  >
                    <span className="text-2xl">{pokedMembers.includes(member.id) ? '✓' : '👋'}</span>
                  </button>
                </div>
              );
            })}
          </main>
        </div>

        <BottomNav />
      </div>
    );
  }

  // Library/Deep Learning Screen
  if (screen === 'library') {
    if (selectedCourse) {
      const course = selectedCourse;
      return (
        <div className="min-h-screen bg-black text-white pb-24">
          <div className="max-w-md mx-auto">
            {/* Header with blur effect */}
            <div className="sticky top-0 z-20 bg-black/90 backdrop-blur-xl border-b border-gray-800">
              <div className="p-6">
                <button onClick={() => setSelectedCourse(null)} className="mb-4 hover:scale-110 transition-transform">
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  {course.title}
                </h1>
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1 text-blue-400">
                    <BookOpen className="w-4 h-4" />
                    <span className="font-semibold">{course.lessons} lessons</span>
                  </div>
                  <span className="text-gray-600">•</span>
                  <div className="flex items-center gap-1 text-purple-400">
                    <Clock className="w-4 h-4" />
                    <span className="font-semibold">{course.duration}</span>
                  </div>
                  <span className="text-gray-600">•</span>
                  <span className="text-orange-400 font-semibold">{course.level}</span>
                </div>
              </div>

              {/* Progress */}
              <div className="px-6 pb-6">
                <div className="bg-slate-900 backdrop-blur rounded-2xl p-4 border border-gray-800">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-gray-300">Course Progress</span>
                    <span className="text-blue-400 font-bold text-lg">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500 h-3 rounded-full transition-all duration-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                      style={{width: `${course.progress}%`}}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Instructor Info */}
            <div className="p-6">
              <div className="bg-slate-900 rounded-2xl p-5 border border-gray-800 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-2xl">
                    👨‍🏫
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Expert Instructor</div>
                    <div className="font-bold text-lg">{course.instructor}</div>
                    <div className="text-sm text-blue-400">IELTS Certified Trainer</div>
                  </div>
                </div>
              </div>

              {/* Topics */}
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                Course Content
              </h3>
              <div className="space-y-3">
                {course.topics.map((topic, idx) => (
                  <div 
                    key={idx} 
                    className="group bg-slate-900 backdrop-blur rounded-xl p-4 border border-gray-800 hover:border-blue-500/50 hover:bg-slate-800 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl w-12 h-12 flex items-center justify-center font-bold text-lg shadow-lg">
                          {idx + 1}
                        </div>
                        {idx === 0 && (
                          <div className="absolute -top-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-black"></div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold mb-1 group-hover:text-blue-400 transition-colors">{topic}</div>
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            12 mins
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3" />
                            Video + Quiz
                          </span>
                        </div>
                      </div>
                      <div className="bg-blue-500 rounded-full p-2 group-hover:scale-110 transition-transform">
                        <Play className="w-4 h-4 text-white fill-white" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all">
                Start Learning Now
              </button>
            </div>
          </div>
          <BottomNav />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-black text-white pb-24 overflow-hidden">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="relative p-6 pb-8 bg-black border-b border-gray-800">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-3 shadow-lg shadow-blue-500/30">
                  <Library className="w-7 h-7" />
                </div>
                <div>
                  <h1 className="text-4xl font-extrabold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
                    Library
                  </h1>
                  <p className="text-gray-400 text-sm">Master IELTS with expert courses</p>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-3 gap-3 mt-6">
                <div className="bg-slate-900 backdrop-blur rounded-xl p-3 border border-gray-800">
                  <div className="text-2xl font-bold text-blue-400">{LIBRARY_COURSES.length}</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">Courses</div>
                </div>
                <div className="bg-slate-900 backdrop-blur rounded-xl p-3 border border-gray-800">
                  <div className="text-2xl font-bold text-purple-400">77</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">Lessons</div>
                </div>
                <div className="bg-slate-900 backdrop-blur rounded-xl p-3 border border-gray-800">
                  <div className="text-2xl font-bold text-orange-400">58%</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">Complete</div>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Course */}
          <div className="px-6 mb-6 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Featured Course</h2>
              <div className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                MOST POPULAR
              </div>
            </div>
            
            <div 
              onClick={() => setSelectedCourse(LIBRARY_COURSES[1])}
              className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-6 shadow-2xl shadow-blue-500/30 cursor-pointer hover:scale-[1.02] transition-transform"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="bg-white/20 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">
                    ADVANCED
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-white">{LIBRARY_COURSES[1].title}</h3>
                  <p className="text-blue-100 text-sm mb-3">{LIBRARY_COURSES[1].instructor}</p>
                  <div className="flex items-center gap-3 text-sm text-white/80">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      {LIBRARY_COURSES[1].lessons} lessons
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {LIBRARY_COURSES[1].duration}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/80">Your Progress</span>
                  <span className="text-white font-bold">{LIBRARY_COURSES[1].progress}%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className="bg-white h-2 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                    style={{width: `${LIBRARY_COURSES[1].progress}%`}}
                  ></div>
                </div>
              </div>

              <button className="w-full bg-white text-blue-600 font-bold py-3 rounded-xl hover:bg-blue-50 transition-colors">
                Continue Learning
              </button>
            </div>
          </div>

          {/* All Courses */}
          <div className="px-6">
            <h2 className="text-xl font-bold mb-4">All Courses</h2>
            <div className="space-y-4">
              {LIBRARY_COURSES.map((course, idx) => (
                <div
                  key={course.id}
                  onClick={() => setSelectedCourse(course)}
                  className="group bg-slate-900 backdrop-blur rounded-2xl overflow-hidden cursor-pointer hover:bg-slate-800 transition-all border border-gray-800 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/20"
                >
                  <div className="p-5">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className={`w-2 h-2 rounded-full ${
                            course.progress > 0 ? 'bg-green-500 animate-pulse' : 'bg-gray-500'
                          }`}></div>
                          <span className={`text-xs font-bold uppercase tracking-wider ${
                            course.progress > 0 ? 'text-green-400' : 'text-gray-400'
                          }`}>
                            {course.progress > 0 ? 'In Progress' : 'Not Started'}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg mb-1 group-hover:text-blue-400 transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-sm text-gray-400 mb-3">by {course.instructor}</p>
                      </div>
                      <div className="bg-blue-500/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full">
                        {course.level}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        {course.lessons} lessons
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {course.duration}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        4.9
                      </span>
                    </div>

                    {/* Progress */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-400 font-semibold">Progress</span>
                        <span className="text-xs text-blue-400 font-bold">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                          style={{width: `${course.progress}%`}}
                        ></div>
                      </div>
                    </div>

                    {/* Topics Preview */}
                    <div className="flex gap-2 mb-4 flex-wrap">
                      {course.topics.slice(0, 3).map((topic, topicIdx) => (
                        <span key={topicIdx} className="text-xs bg-slate-800 text-gray-300 px-2 py-1 rounded">
                          {topic.length > 20 ? topic.slice(0, 20) + '...' : topic}
                        </span>
                      ))}
                      {course.topics.length > 3 && (
                        <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded font-semibold">
                          +{course.topics.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* CTA Button */}
                    <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 rounded-xl text-sm transition-all group-hover:shadow-lg group-hover:shadow-blue-500/30">
                      {course.progress > 0 ? (
                        <span className="flex items-center justify-center gap-2">
                          <Play className="w-4 h-4 fill-white" />
                          Continue Learning
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <Zap className="w-4 h-4" />
                          Start Course
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  // Progress/Profile Screen
  if (screen === 'progress') {
    return (
      <div className="min-h-screen bg-slate-900 text-white pb-24">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-4">
            <button onClick={() => setScreen('home')}>
              <User className="w-7 h-7 text-blue-500" />
            </button>
            <h2 className="text-lg font-bold">Personal Hub</h2>
            <button>
              <Settings className="w-6 h-6" />
            </button>
          </div>

          {/* Profile */}
          <div className="flex flex-col items-center p-6">
            <div className="relative mb-4">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 opacity-75 blur"></div>
              <div className="relative w-32 h-32 rounded-full bg-slate-800 flex items-center justify-center text-6xl border-4 border-slate-900">
                👨‍🎓
              </div>
              <div className="absolute bottom-0 right-0 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-slate-900">
                LVL 12
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-1">Level 12 Scholar</h3>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500" />
              <p className="text-gray-400 text-sm">Top 5% this week</p>
            </div>
          </div>

          {/* XP Progress */}
          <div className="mx-4 p-5 rounded-2xl bg-slate-800 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Next Milestone</p>
                <p className="text-lg font-bold">Master Scholar</p>
              </div>
              <p className="text-blue-400 font-bold">82%</p>
            </div>
            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden mb-3">
              <div className="h-full bg-blue-500 rounded-full" style={{width: '82%'}}></div>
            </div>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> 550 XP to Level 13
            </p>
          </div>

          {/* Skill Matrix */}
          <div className="px-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Skill Matrix</h3>
              <button className="text-blue-400 text-sm font-semibold">View History</button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { skill: 'Reading', band: 7.5, progress: 85, color: 'blue', icon: Book },
                { skill: 'Listening', band: 8.0, progress: 90, color: 'green', icon: Headphones },
                { skill: 'Writing', band: 6.0, progress: 60, color: 'orange', icon: Edit },
                { skill: 'Speaking', band: 6.5, progress: 65, color: 'purple', icon: Mic }
              ].map(({ skill, band, progress, color, icon: Icon }) => (
                <div key={skill} className="bg-slate-800 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`bg-${color}-500/10 text-${color}-500 p-2 rounded-lg`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400 font-bold uppercase">Est. Band</p>
                      <p className="text-xl font-bold">{band}</p>
                    </div>
                  </div>
                  <h4 className="font-bold mb-3">{skill}</h4>
                  <div className="w-full bg-slate-700 h-1.5 rounded-full">
                    <div 
                      className={`bg-${color}-500 h-1.5 rounded-full`}
                      style={{width: `${progress}%`}}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insights */}
          <div className="px-4">
            <h3 className="text-xl font-bold mb-4">Insights</h3>
            <div className="space-y-3">
              <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  <p className="text-green-400 text-sm font-bold uppercase">Recent Improvements</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Fluency</span>
                    <span className="text-green-400 font-bold">+0.5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Vocabulary Diversity</span>
                    <span className="text-green-400 font-bold">+10%</span>
                  </div>
                </div>
              </div>

              <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-5 h-5 text-orange-500" />
                  <p className="text-orange-400 text-sm font-bold uppercase">Focus Areas</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Punctuation</span>
                    <button className="bg-orange-500 text-white text-xs font-bold py-1 px-3 rounded-full">PRACTICE</button>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Tense Consistency</span>
                    <button className="bg-orange-500 text-white text-xs font-bold py-1 px-3 rounded-full">PRACTICE</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  return null;
}
