// import { useState, useEffect } from 'react';
// import { useAuth } from '../../contexts/AuthContext';
// import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay } from 'date-fns';
// import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
// import { motion } from 'framer-motion';
// import '../../styles/Dashboard/MoodCalendar.css';

// const moodColors = {
//   happy: '#FFD166',
//   calm: '#06D6A0',
//   energetic: '#EF476F',
//   anxious: '#FF9A5A',
//   sad: '#118AB2',
//   neutral: '#C4C4C4'
// };

// export default function MoodCalendar() {
//   const { currentUser } = useAuth();
//   const [currentDate, setCurrentDate] = useState(new Date());
//   const [moodData, setMoodData] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   // Fetch mood data for the current month
//   useEffect(() => {
//     const fetchMoodData = async () => {
//       try {
//         setLoading(true);
//         setError('');
        
//         // In a real app, you would fetch from your backend
//         const mockData = generateMockData(currentDate);
//         setMoodData(mockData);
//       } catch (err) {
//         setError('Failed to load mood calendar data');
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (currentUser) {
//       fetchMoodData();
//     }
//   }, [currentDate, currentUser]);

//   const navigateMonth = (direction) => {
//     setCurrentDate(prevDate => {
//       const newDate = new Date(prevDate);
//       newDate.setMonth(direction === 'prev' ? newDate.getMonth() - 1 : newDate.getMonth() + 1);
//       return newDate;
//     });
//   };

//   const monthStart = startOfMonth(currentDate);
//   const monthEnd = endOfMonth(currentDate);
//   const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

//   // Generate mock data - replace with actual API call
//   const generateMockData = (date) => {
//     const daysInMonth = eachDayOfInterval({
//       start: startOfMonth(date),
//       end: endOfMonth(date)
//     });

//     const moods = ['happy', 'calm', 'energetic', 'anxious', 'sad', 'neutral'];
    
//     return daysInMonth.reduce((acc, day) => {
//       // Only mark some days with moods for the mock data
//       if (Math.random() > 0.7) {
//         const randomMood = moods[Math.floor(Math.random() * moods.length)];
//         acc[format(day, 'yyyy-MM-dd')] = randomMood;
//       }
//       return acc;
//     }, {});
//   };

//   const handleDayClick = (day) => {
//     // In a real app, you might show details for that day
//     console.log('Selected day:', day, 'Mood:', moodData[format(day, 'yyyy-MM-dd')]);
//   };

//   return (
//     <div className="mood-calendar">
//       <div className="calendar-header">
//         <button 
//           onClick={() => navigateMonth('prev')}
//           className="nav-button"
//           aria-label="Previous month"
//         >
//           <FiChevronLeft />
//         </button>
        
//         <h3 className="month-title">
//           {format(currentDate, 'MMMM yyyy')}
//         </h3>
        
//         <button 
//           onClick={() => navigateMonth('next')}
//           className="nav-button"
//           aria-label="Next month"
//         >
//           <FiChevronRight />
//         </button>
//       </div>

//       {error && (
//         <motion.div 
//           className="calendar-error"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//         >
//           {error}
//         </motion.div>
//       )}

//       {loading ? (
//         <div className="calendar-loading">
//           <div className="loading-spinner"></div>
//         </div>
//       ) : (
//         <div className="calendar-grid">
//           {/* Day names header */}
//           {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
//             <div key={day} className="day-header">
//               {day}
//             </div>
//           ))}

//           {/* Calendar cells */}
//           {monthDays.map(day => {
//             const dayKey = format(day, 'yyyy-MM-dd');
//             const mood = moodData[dayKey];
//             const isCurrentMonth = isSameMonth(day, currentDate);
//             const isToday = isSameDay(day, new Date());

//             return (
//               <motion.div
//                 key={dayKey}
//                 className={`calendar-cell ${isCurrentMonth ? '' : 'other-month'} ${isToday ? 'today' : ''}`}
//                 onClick={() => handleDayClick(day)}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.3 }}
//               >
//                 <div className="day-number">{format(day, 'd')}</div>
//                 {mood && (
//                   <motion.div
//                     className="mood-indicator"
//                     style={{ backgroundColor: moodColors[mood] }}
//                     initial={{ scale: 0 }}
//                     animate={{ scale: 1 }}
//                     title={mood}
//                   />
//                 )}
//               </motion.div>
//             );
//           })}
//         </div>
//       )}

//       <div className="calendar-legend">
//         {Object.entries(moodColors).map(([mood, color]) => (
//           <div key={mood} className="legend-item">
//             <div className="legend-color" style={{ backgroundColor: color }} />
//             <span>{mood.charAt(0).toUpperCase() + mood.slice(1)}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

























import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay } from 'date-fns';
import '../../styles/dashboard/MoodCalendar.css';

export default function MoodCalendar() {
  const today = new Date();

  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  return (
    <div className="mood-calendar">
      <div className="calendar-header">
        <h3 className="month-title">
          {format(today, 'MMMM yyyy')}
        </h3>
      </div>

      <div className="calendar-grid">
        {/* Day names header */}
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="day-header">
            {day}
          </div>
        ))}

        {/* Calendar cells */}
        {monthDays.map(day => {
          const isCurrentMonth = isSameMonth(day, today);
          const isToday = isSameDay(day, today);

          return (
            <div
              key={format(day, 'yyyy-MM-dd')}
              className={`calendar-cell ${isCurrentMonth ? '' : 'other-month'} ${isToday ? 'today' : ''}`}
            >
              <div className="day-number">{format(day, 'd')}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
