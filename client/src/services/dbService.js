// import { database } from '../firebase';
// import { ref, push, set, onValue } from 'firebase/database';
// // Save mood entry to database
// export const saveMoodEntry = (userId, moodData) => {
//   const moodEntriesRef = ref(database, `users/${userId}/moodEntries`);
//   const newEntryRef = push(moodEntriesRef);
  
//   return set(newEntryRef, {
//     ...moodData,
//     timestamp: Date.now()
//   });
// };

// // Get user's mood history
// export const getMoodHistory = (userId, callback) => {
//   const moodEntriesRef = ref(database, `users/${userId}/moodEntries`);
  
//   onValue(moodEntriesRef, (snapshot) => {
//     const data = snapshot.val();
//     callback(data ? Object.values(data) : []);
//   });
// };



import { database } from "../firebase";
import { ref, push, set, onValue, off } from "firebase/database";

// Save mood entry to database
export const saveMoodEntry = async (userId, moodData) => {
  try {
    const moodEntriesRef = ref(database, `users/${userId}/moodEntries`);
    const newEntryRef = push(moodEntriesRef);

    await set(newEntryRef, {
      ...moodData,
      timestamp: Date.now(),
    });

    return true;
  } catch (error) {
    console.error("Error saving mood entry:", error);
    return false;
  }
};

// Get user's mood history (with unsubscribe option)
export const getMoodHistory = (userId, callback) => {
  const moodEntriesRef = ref(database, `users/${userId}/moodEntries`);

  const unsubscribe = onValue(moodEntriesRef, (snapshot) => {
    const data = snapshot.val();
    callback(data ? Object.values(data) : []);
  });

  // Return unsubscribe function so component can clean up
  return () => off(moodEntriesRef);
};
