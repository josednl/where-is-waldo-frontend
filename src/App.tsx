import Navbar from "components/navbar/Navbar.tsx";
import { Outlet } from "react-router-dom";
import Footer from "components/footer/Footer";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />
      <main className="flex-grow pt-16 sm:pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;
