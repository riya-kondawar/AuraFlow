// import { useState, useEffect } from 'react';
// import { useAuth } from '../../contexts/AuthContext';
// import { motion } from 'framer-motion';
// import {  FiAward, FiCalendar } from 'react-icons/fi';
// import '../../styles/dashboard/StreakCounter.css';

// export default function StreakCounter({ streak }) {
//   const [currentStreak, setCurrentStreak] = useState(streak || 0);
//   const [showCelebration, setShowCelebration] = useState(false);
//   const [milestones, setMilestones] = useState([]);
//   const { currentUser } = useAuth();

//   useEffect(() => {
//     setCurrentStreak(streak);
    
//     // Show celebration for streaks of 3+ days when they increase
//     if (streak >= 3 && streak > currentStreak) {
//       setShowCelebration(true);
//       const timer = setTimeout(() => setShowCelebration(false), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [streak, currentStreak]);

//   useEffect(() => {
//     // Generate milestone data
//     const streakMilestones = [
//       { days: 3, achieved: streak >= 3, reward: "3-day streak badge" },
//       { days: 7, achieved: streak >= 7, reward: "Weekly champion badge" },
//       { days: 14, achieved: streak >= 14, reward: "Fortnight master badge" },
//       { days: 30, achieved: streak >= 30, reward: "Monthly legend badge" }
//     ];
//     setMilestones(streakMilestones);
//   }, [streak]);

//   const getStreakMessage = () => {
//     if (currentStreak === 0) return "Start your streak today!";
//     if (currentStreak === 1) return "1 day streak! Keep going!";
//     if (currentStreak < 7) return `${currentStreak} days in a row!`;
//     if (currentStreak < 14) return `Amazing! ${currentStreak} days!`;
//     return `Incredible ${currentStreak} day streak!`;
//   };

//   const getFlameSize = () => {
//     if (currentStreak < 3) return 24;
//     if (currentStreak < 7) return 32;
//     if (currentStreak < 14) return 40;
//     return 48;
//   };

//   return (
//     <div className="streak-counter">
//       {/* Celebration Animation */}
//       {showCelebration && (
//         <motion.div 
//           className="celebration"
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           exit={{ opacity: 0 }}
//         >
//           <div className="confetti"></div>
//           <div className="celebration-content">
//             <FiAward className="celebration-icon" />
//             <h3>Streak Updated!</h3>
//             <p>You're on a {currentStreak}-day streak!</p>
//           </div>
//         </motion.div>
//       )}

//       <div className="streak-header">
//         <h3>
//           <FiAward className="streak-icon" /> 
//           Current Streak
//         </h3>
//       </div>

//       <div className="streak-display">
//         <motion.div
//           className="flame-container"
//           animate={{ 
//             scale: [1, 1.05, 1],
//             transition: { repeat: Infinity, duration: 2 } 
//           }}
//         >
//           <FiAward className="flame" 
//             size={getFlameSize()}
//             style={{ 
//               color: currentStreak > 0 ? '#FF9F1C' : '#CCCCCC',
//               filter: currentStreak > 0 ? `drop-shadow(0 0 8px rgba(255, 159, 28, ${currentStreak/20}))` : 'none'
//             }}
//           />
//           <div className="streak-number">{currentStreak}</div>
//         </motion.div>
        
//         <div className="streak-message">
//           {getStreakMessage()}
//         </div>
//       </div>

//       <div className="milestones-section">
//         <h4>
//           <FiAward className="milestone-icon" />
//           Milestones
//         </h4>
        
//         <div className="milestones-list">
//           {milestones.map((milestone, index) => (
//             <motion.div
//               key={index}
//               className={`milestone-item ${milestone.achieved ? 'achieved' : ''}`}
//               whileHover={{ scale: 1.02 }}
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//             >
//               <div className="milestone-days">
//                 {milestone.days} days
//               </div>
//               <div className="milestone-reward">
//                 {milestone.achieved ? (
//                   <>
//                     <span className="checkmark">✓</span> 
//                     {milestone.reward}
//                   </>
//                 ) : (
//                   milestone.reward
//                 )}
//               </div>
//               {milestone.achieved && (
//                 <div className="milestone-badge">
//                   <FiAward />
//                 </div>
//               )}
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       <div className="streak-tip">
//         <FiCalendar className="tip-icon" />
//         Log your mood daily to maintain your streak!
//       </div>
//     </div>
//   );
// }





import { useState, useEffect } from 'react';
import { FiAward, FiCalendar } from 'react-icons/fi';
import '../../styles/dashboard/StreakCounter.css';

export default function StreakCounter({ streak = 0 }) {
  const [currentStreak, setCurrentStreak] = useState(streak);

  useEffect(() => {
    setCurrentStreak(streak);
  }, [streak]);

  const getStreakMessage = () => {
    if (currentStreak === 0) return "Start your streak today!";
    if (currentStreak === 1) return "🔥 1 day streak!";
    if (currentStreak < 7) return `🔥 ${currentStreak} days in a row!`;
    return `🌟 ${currentStreak} day streak! Keep it up!`;
  };

  return (
    <div className="streak-counter">
      <div className="streak-header">
        <h3>
          <FiAward className="streak-icon" />
          Current Streak
        </h3>
      </div>

      <div className="streak-display">
        <div className="streak-number">{currentStreak}</div>
        <p className="streak-message">{getStreakMessage()}</p>
      </div>

      <div className="streak-tip">
        <FiCalendar className="tip-icon" />
        Log your mood daily to maintain your streak
      </div>
    </div>
  );
}
