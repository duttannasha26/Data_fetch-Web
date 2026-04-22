# 🎓 Firebase Student Data Explorer

A professional, real-time web application built with **React** and **Vite** that fetches and visualizes student records from **Firebase Firestore**.

![Student Dashboard](https://img.shields.io/badge/Status-Live-success)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Firebase](https://img.shields.io/badge/firebase-ffca28?style=for-the-badge&logo=firebase&logoColor=black)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

## ✨ Features

- **Real-time Sync**: Automatically updates the dashboard whenever data changes in the Firestore `students` collection.
- **Professional Table View**: An Excel-like grid layout with a modern dark-mode aesthetic and glassmorphism effects.
- **Auto-Calculating Analytics**: Automatically calculates **Total Marks** (Sum of Chemistry, Physics, and Maths).
- **Live Ranking**: The list is automatically sorted by the highest total marks.
- **Smart Filtering**:
  - **Alphabet Filter**: Search for students by the first letter of their name.
  - **Performance Slider**: Filter students based on a minimum total score threshold.
- **Responsive Design**: Works perfectly across all device sizes.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/duttannasha26/Data_fetch-Web.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite
- **Backend**: Firebase Firestore (Real-time listeners)
- **Styling**: Vanilla CSS (Custom Glassmorphism Design)

## 📁 Project Structure

- `src/firebase.js`: Firebase SDK initialization and Firestore configuration.
- `src/App.jsx`: Main application logic, including filtering, sorting, and real-time data fetching.
- `src/index.css`: Custom design system and professional table styles.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
