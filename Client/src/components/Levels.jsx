import { Link } from "react-router-dom";
import Navbar from "../components/Navbar"; // تأكد من مسار Navbar
import Footer from "../components/Footer"; // تأكد من مسار Footer

const levelData = [
  { id: 1, name: "Level 1: What is Computer", image: "/Levels/level1.png" },
  { id: 2, name: "Level 2: How Computer See Patterns", image: "/Levels/level2.png" },
  { id: 3, name: "Level 3: Classification With Objects", image: "/Levels/level3.png" },
  { id: 4, name: "Level 4", image: "/Levels/level4.png" },
  { id: 5, name: "Level 5", image: "/Levels/level5.png" },
];

export default function Levels() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar ثابت */}
      <Navbar />

      {/* المحتوى الرئيسي */}
      <div className="flex-grow max-w-6xl mx-auto mt-6 px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center sm:text-left text-purple-900 font-poppins">
          Levels
        </h2>
        <p className="text-sm sm:text-base mb-6 text-center sm:text-left text-gray-700 font-poppins">
          All Development Levels
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {levelData.map(level => (
            <Link
              key={level.id}
              to={`/quiz/${level.id}`}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition transform hover:-translate-y-1 overflow-hidden flex flex-col"
            >
              <img
                src={level.image}
                alt={level.name}
                className="w-full h-40 sm:h-44 md:h-48 object-cover"
              />
              <div className="p-4 text-center sm:text-left">
                <span className="font-medium text-gray-900 text-base sm:text-lg">
                  {level.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
