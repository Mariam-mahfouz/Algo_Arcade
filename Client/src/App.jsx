import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// Landing Page Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PurposeSection from "./components/PurposeSection";
import FeaturesSection from "./components/FeaturesSection";
import ScheduleSection from "./components/ScheduleSection";
import ServicesSection from "./components/ServicesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import Footer from "./components/Footer";

// Levels & Quiz Components
import Levels from "./components/Levels";
import Quiz from "./components/Quiz";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import ShoppingPage from "./pages/ShoppingPage";
import UserDashboard from "./pages/UserDashboard"; // ✅ أضفناها

function App() {
  const [progress, setProgress] = useState(0);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* خلفية بنفسجي فاتح زي الLanding */}
      <div className="absolute -top-28 -left-28 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/20 to-pink-500/20 rounded-full blur-[80px] -z-10"></div>

      <div className="overflow-hidden">
        {/* ✅ Navbar ثابت في كل الصفحات */}
        <Navbar />

        <Routes>
          {/* 🏠 الصفحة الرئيسية */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <PurposeSection />
                <FeaturesSection />
                <ScheduleSection />
                <ServicesSection />
                <TestimonialsSection />
                <Footer />
              </>
            }
          />

          {/* 🔐 صفحات تسجيل الدخول والتسجيل */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* 👤 صفحة المستخدم بعد تسجيل الدخول */}
          <Route path="/user" element={<UserDashboard />} />

          {/* 🛍️ صفحة التسوق */}
          <Route path="/shop" element={<ShoppingPage />} />

          {/* 🧩 المستويات والاختبارات */}
          <Route path="/levels" element={<Levels />} />
          <Route
            path="/quiz/:levelId"
            element={<Quiz setProgress={setProgress} />}
          />
        </Routes>
      </div>
    </main>
  );
}

export default App;
