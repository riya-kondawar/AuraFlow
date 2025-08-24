const admin = require('firebase-admin');

exports.register = async (req, res) => {
  // Your registration logic (or just say "handled on frontend")
  res.send("Register logic handled on client side.");
};

exports.login = async (req, res) => {
  // Same here, you likely authenticate on frontend
  res.send("Login logic handled on client side.");
};

exports.getCurrentUser = (req, res) => {
  res.json({ uid: req.user.uid, email: req.user.email });
};

exports.logout = async (req, res) => {
  // There’s no real server-side logout in Firebase,
  // just let the client clear the token.
  res.send("Logged out");
};
