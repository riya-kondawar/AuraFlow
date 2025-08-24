> DashboardPage.jsx
> AnalysisPage.jsx





# 🎨 AuraFlow

**Color-Based Mood and Stress Analyzer**  
*Theme: Mental Health + UX Psychology*

---

## 🧠 Overview

**AuraFlow** is an innovative web application that leverages **color psychology** and **expressive user input** to analyze a user’s **mood and stress levels**. Instead of relying on traditional questionnaires, users draw or select colors/shapes that reflect how they feel. This abstract and non-verbal approach helps users who may find it difficult to express emotions in words.

**AuraFlow** is a "non-verbal", creative "mental health app" that fills the gap between clinical mood tracking and expressive art therapy.

---

## 🌟 Why AuraFlow Stands Out

- 🎨 **Unique UX**: Encourages expression through art and color rather than text.
- 🧘 **Emotion-Centered**: Supports users in understanding their mental state.
- 🎵 **Personalized Self-Care**: Recommends music, art therapy, or mindfulness tips based on user mood.
- 🤯 **Minimal Cognitive Load**: Ideal for users experiencing stress or emotional fatigue.

---

## 🧩 Features

- Canvas-based color/shape drawing interface
- Mood analysis using color psychology
- Optional text-based mood journaling
- Personalized suggestions:
  - Music playlists
  - Breathing exercises
  - Color-based art or prompts
- Minimalistic and soothing UI

---

## 🛠️ Tech Stack

### Frontend
- **React.js**
- **HTML5 Canvas** for freehand color drawing
- **Tailwind CSS** for styling
- **React Router DOM** for navigation

### Backend
- **Node.js** + **Express.js**
- Optional: Python ML/AI service for deeper mood inference

---

## 💡 Future Improvements

- Integrate ML-based mood prediction from drawings
- Add user login with progress tracking
- Mood analytics dashboard
- Support for dark/light themes
- Integration with Spotify or YouTube for music therapy

---

## Built by Riya with 💚

---



















🎨 AuraFlow: Color Mood Journal
Translate your feelings into color. AuraFlow is a simple, beautiful, and insightful digital journal that helps you track your mood through the power of color.

🌟 About The Project
In a fast-paced world, understanding our emotional state is more important than ever. AuraFlow offers a unique and creative way to practice mindfulness. Instead of just writing, you select a color that represents your current mood. The app then analyzes your chosen color to provide gentle insights and positive suggestions, helping you become more in tune with your inner self.

This project was built to be a lightweight, single-page application that is easy to use and provides a moment of calm and reflection in your day.

✨ Features
Interactive Color Picker: Choose any color from the full spectrum to perfectly match your feelings.

Mood Palette: Quick-select from a palette of common mood colors (Happy, Calm, Energetic, etc.).

Intelligent Mood Analysis: Leverages The Color API to provide a dynamic analysis based on the hue, saturation, and lightness of your chosen color.

Personalized Suggestions: Receive gentle, actionable suggestions tailored to your analyzed mood.

Local Storage History: All your entries are saved securely in your browser's local storage, so your journal is always private and accessible.

Modern & Responsive UI: A clean, beautiful, and mobile-friendly dark theme that's easy on the eyes.

🛠️ Tech Stack
This project is built with a modern and efficient tech stack:

Frontend: React (with Hooks)

Styling: CSS Modules & Vanilla CSS

API: The Color API for dynamic color analysis

Build Tool: Vite

🚀 Getting Started
To get a local copy up and running, follow these simple steps.

Prerequisites
You need to have Node.js (version 16 or later) and npm installed on your machine.

Installation
Clone the repository:

git clone https://github.com/your-username/auraflow-react.git

Navigate to the project directory:

cd auraflow-react

Install NPM packages:

npm install

Start the development server:

npm run dev

Your application should now be running on http://localhost:5173 (or the next available port).

⚙️ How It Works
AuraFlow's core analysis feature is powered by a seamless integration with The Color API.

When you select a color and click "Analyze," the app extracts the hex code (e.g., #6a5acd).

A fetch request is sent to The Color API endpoint: https://www.thecolorapi.com/id?hex=6a5acd.

The API returns a rich JSON object containing detailed information about the color, including its HSL (Hue, Saturation, Lightness) values.

A custom mapping function within the app translates these HSL values into a corresponding mood and energy level. For example, high saturation yellows are mapped to "Happy," while low-lightness colors are mapped to "Sad."

This dynamic analysis is then presented to you with tailored suggestions.

This approach allows AuraFlow to provide a nuanced interpretation for any of the 16.7 million colors you can choose, making each entry unique and personal.

📈 Future Improvements
AuraFlow is a great starting point, and here are some ideas for future development:

[ ] User Authentication: Add a full backend with user accounts to sync journals across devices.

[ ] Data Visualization: Create a history page with charts and graphs to visualize mood patterns over time.

[ ] Drawing Canvas: Allow users to draw or doodle on a canvas with their chosen color for more creative expression.

[ ] Note Taking: Add the ability to attach a detailed text note to each color entry.

Feel free to fork this project and add your own features!