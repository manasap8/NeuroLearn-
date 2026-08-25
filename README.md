# 🧠 NeuroLearn

> **Adaptive Learning for Everyone** — An accessible, neurodivergent-friendly learning platform that shapes itself around how you think.

🌐 **Live Demo:** [https://neurolearn-497792833956.asia-southeast1.run.app](https://neurolearn-497792833956.asia-southeast1.run.app)

---

## ✨ Overview

**NeuroLearn** is an interactive educational web platform designed to support neurodivergent learners (ADHD, Dyslexia, Autism, Visual learners, and sensory-sensitive individuals) with customizable reading modes, chunked lessons, interactive flashcards, quizzes, and focus tools.

---

## 🚀 Key Features

### 🎨 Adaptive Accessibility Modes
- **Clean Blue Focus (ADHD)**: High-contrast headings, chunked single-concept presentation, left accent borders, and reduced visual clutter.
- **Warm Reading (Dyslexia)**: Warm yellow background, Atkinson Hyperlegible typography, wider character/word spacing, and specialized line heights.
- **Calm Sage (Autism / Sensory)**: Soft muted palettes, eliminated drop shadows, and reduced visual stimuli.
- **Visual Explorer**: Vibrant dark theme emphasizing diagrams, emoji cues, and visual summaries.
- **High Contrast**: Pure black & gold styling for enhanced visibility.

### 🛠️ Built-in Sensory & Reading Tools
- **🔊 Text-to-Speech (TTS)** with synchronized sentence highlighting.
- **📏 Reading Ruler**: Follow-cursor focus bar to track lines smoothly.
- **⏱️ Pomodoro Focus Timer**: Customizable intervals with visual progress rings.
- **📖 Instant Word Definitions**: Click any highlighted key term for a friendly explanation.
- **✨ Self-Learning Sandbox**: Paste any complex text to automatically break it down and simplify it for your active mode.

### 📚 Interactive Curriculum & Gamification
- **Curricular & Non-Curricular Subjects**: Science, History, English, Computer Science, Geography, and Life Skills.
- **Active Recall**: 3D flip flashcards and instant-feedback multiple-choice quizzes.
- **Progress Tracking**: Daily study streaks, XP rewards, subject completion bars, and visual concept mind maps.
- **🤖 NeuroBot Assistant**: Built-in context-aware assistant for simple explanations.

---

## 📁 Project Structure

```
NeuroLearn/
├── css/
│   ├── style.css         # Master stylesheet aggregating CSS modules
│   ├── themes.css        # Palette variables and accessibility mode themes
│   ├── auth.css          # Login, signup, and user management styles
│   ├── layout.css        # Base navigation, hero, comfort grid, and typography
│   ├── lesson.css        # Lesson viewer, chapter sidebars, and visual timelines
│   └── components.css    # Flashcards, quiz, Pomodoro timer, and chatbot
├── js/
│   ├── app.js            # App initialization and bootstrap
│   ├── auth.js           # Authentication and user session management
│   ├── chatbot.js        # NeuroBot assistant logic
│   ├── dashboard.js      # Progress charts and analytics
│   ├── data.js           # Subjects, lessons, and knowledge base
│   ├── flashcards.js     # 3D interactive flashcard engine
│   ├── navigation.js     # Routing and display mode switching
│   ├── quiz.js           # Interactive assessment questions and XP awards
│   ├── state.js          # Global app state and persistence
│   ├── subjects.js       # Subject catalog and chunked lesson reader
│   └── tools.js          # TTS, Pomodoro timer, reading ruler, and sandbox
├── index.html            # Main application HTML markup
├── metadata.json         # Project metadata
└── package.json          # Dependency and script definitions
```

---

## 💻 Getting Started

### Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/manasap8/NeuroLearn.git
   cd NeuroLearn
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
