// const express = require('express');

// // Example GET route
// router.get('/', (req, res) => {
//   res.json({ message: 'Mood API is working!' });
// });

// module.exports = router;

const express = require('express');
const { verifyToken } = require('../middleware/authMiddleware');
const moodController = require('../controllers/moodController');

const router = express.Router();

router.post('/analyze', verifyToken, moodController.analyzeMood);
router.post('/save', verifyToken, moodController.saveMood);

module.exports = router;
