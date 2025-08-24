// const express = require('express');
// const cors = require('cors');
// const bodyParser = require('body-parser');

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(bodyParser.json());

// // Basic test endpoint
// app.get('/api/test', (req, res) => {
//   res.json({ message: "ColorCare backend is working!" });
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });



// const colorPsychologyMap = {
//   // Red
//   '#FF0000': { mood: 'passionate', stress: 'high', energy: 'high' },
//   '#FF6B6B': { mood: 'playful', stress: 'medium', energy: 'medium' },
  
//   // Blue
//   '#0000FF': { mood: 'calm', stress: 'low', energy: 'low' },
//   '#4CC9F0': { mood: 'refreshed', stress: 'very low', energy: 'medium' },
  
//   // Green
//   '#00FF00': { mood: 'balanced', stress: 'low', energy: 'medium' },
//   '#38B000': { mood: 'grounded', stress: 'low', energy: 'medium' },
  
//   // Yellow
//   '#FFFF00': { mood: 'cheerful', stress: 'medium', energy: 'high' },
//   '#FFD166': { mood: 'optimistic', stress: 'low', energy: 'medium' },
  
//   // Purple
//   '#800080': { mood: 'creative', stress: 'medium', energy: 'medium' },
//   '#C77DFF': { mood: 'spiritual', stress: 'low', energy: 'low' },
// };

// app.post('/api/analyze-mood', (req, res) => {
//   const { color } = req.body;
//   const closestColor = findClosestColor(color, Object.keys(colorPsychologyMap));
//   const analysis = colorPsychologyMap[closestColor];
  
//   if (analysis) {
//     // Add recommendations based on mood
//     analysis.recommendations = generateRecommendations(analysis);
//     res.json(analysis);
//   } else {
//     res.status(400).json({ error: 'Color not recognized' });
//   }
// });

// // // Helper functions
// // function findClosestColor(inputHex, colorPalette) {
// //   // Simple implementation - in reality you'd want proper color distance calculation
// //   return colorPalette.reduce((prev, curr) => 
// //     Math.abs(parseInt(curr.replace('#', ''), 16) - parseInt(inputHex.replace('#', ''), 16) < 
// //     Math.abs(parseInt(prev.replace('#', ''), 16) - parseInt(inputHex.replace('#', ''), 16)) ? curr : prev
// //   );
// // }

// function generateRecommendations(moodData) {
//   const recommendations = [];
  
//   if (moodData.stress === 'high') {
//     recommendations.push('Deep breathing exercise', 'Progressive muscle relaxation');
//   }
  
//   if (moodData.energy === 'low') {
//     recommendations.push('Short walk outside', 'Hydrate with water');
//   }
  
//   // Add more condition-based recommendations
//   return recommendations;
// }


require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initializeApp } = require('firebase/app');
const { getAuth } = require('firebase/auth');
const admin = require('firebase-admin');

const app = express();
const PORT = process.env.PORT || 5000;

// Firebase Admin SDK
const serviceAccount = require('./serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: process.env.FIREBASE_DATABASE_URL
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/moods', require('./routes/moodRoutes'));

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});