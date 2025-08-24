// moodController.js
const admin = require('firebase-admin');

exports.analyzeMood = async (req, res) => {
  try {
    const { colors, text } = req.body;

    // Dummy analysis for now (replace with actual logic later)
    const mood = colors.includes('#0000FF') ? 'calm' : 'stressed';
    const suggestion = mood === 'calm' ? 'Take a deep breath 🌬️' : 'Try some music therapy 🎶';

    res.json({ mood, suggestion });
  } catch (err) {
    console.error('Mood analysis failed:', err);
    res.status(500).json({ error: 'Mood analysis failed' });
  }
};

exports.saveMood = async (req, res) => {
  try {
    const { mood, suggestion } = req.body;
    const uid = req.user.uid;

    const db = admin.database();
    const moodRef = db.ref(`users/${uid}/moods`).push();

    await moodRef.set({
      mood,
      suggestion,
      timestamp: Date.now()
    });

    res.json({ message: 'Mood saved successfully' });
  } catch (err) {
    console.error('Failed to save mood:', err);
    res.status(500).json({ error: 'Failed to save mood' });
  }
};
