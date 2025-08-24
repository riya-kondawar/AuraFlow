import { database } from '../firebase';
import { ref, set, onValue, off } from 'firebase/database';

export const createUserProfile = (userId, profileData) => {
  return set(ref(database, `users/${userId}/profile`), {
    ...profileData,
    createdAt: Date.now()
  });
};

export const getUserProfile = (userId, callback) => {
  const profileRef = ref(database, `users/${userId}/profile`);
  
  onValue(profileRef, (snapshot) => {
    callback(snapshot.val());
  });
  
  // Return unsubscribe function
  return () => off(profileRef);
};

export const updateUserProfile = (userId, updates) => {
  return set(ref(database, `users/${userId}/profile`), updates);
};