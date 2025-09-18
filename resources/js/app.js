import React from "react";


function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-white">
      <h1 className="text-5xl font-bold mb-4">Welcome to MyApp</h1>
      <p className="text-xl">Your React + Tailwind project is ready!</p>
      <button className="mt-6 px-6 py-3 bg-white text-pink-500 font-semibold rounded-lg shadow-lg hover:bg-pink-500 hover:text-white transition">
        Get Started
      </button>
    </div>
  );
}

export default App;
