import React from "react";
import MainRoutes from "./routes/MainRoutes.jsx";
import Navbar from "./components/Navbar.jsx";

const App = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@400;500;600;700;800&display=swap');

        * {
          font-family: 'Space Grotesk', sans-serif;
        }

        h1, h2, h3, h4, h5, h6 {
          font-family: 'Bebas Neue', sans-serif;
          letter-spacing: 0.05em;
        }
      `}</style>

      <div className="min-h-screen w-full bg-yellow-400 text-black antialiased">
        <div className="h-1 w-full bg-black" />
        <Navbar />
        <main className="max-w-6xl mx-auto px-6 py-10">
          <MainRoutes />
        </main>
      </div>
    </>
  );
};

export default App;