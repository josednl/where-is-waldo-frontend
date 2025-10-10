import { ArrowRight, Zap, Lightbulb, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <section className="max-w-4xl w-full bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-6 sm:p-10 lg:p-12 border border-gray-200 dark:border-gray-800">
        {/* Hero Header */}
        <header className="text-center mb-12">
          <Zap className="w-12 h-12 text-indigo-600 dark:text-indigo-400 mx-auto mb-4 animate-pulse" />
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">
            Photo Tagging Challenge
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Test your visual speed and accuracy. Are you ready to find the
            hidden targets?
          </p>
        </header>

        {/* Instructions Section */}
        <section aria-labelledby="how-it-works" className="mb-12">
          <h2
            id="how-it-works"
            className="text-2xl font-bold text-gray-800 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-4 mb-6 flex items-center"
          >
            <Lightbulb className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mr-2" />
            How It Works
          </h2>

          <ol className="space-y-8 list-decimal list-inside">
            <li className="flex items-start">
              <div className="flex-shrink-0 text-2xl font-bold text-indigo-500 dark:text-indigo-400 mr-4 mt-1">
                1.
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                  Locate the Targets
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  A complex image filled with characters (like Waldo, The
                  Wizard, Wilma, etc.) will be presented. Your goal is to{" "}
                  <strong className="text-indigo-600 dark:text-indigo-400">
                    find and tag them all
                  </strong>
                  .
                </p>
              </div>
            </li>

            <li className="flex items-start">
              <div className="flex-shrink-0 text-2xl font-bold text-indigo-500 dark:text-indigo-400 mr-4 mt-1">
                2.
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                  Mark the Spot
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Click on the image</strong> where you believe a
                  character is hiding. A targeting box will appear ready for
                  verification.
                </p>
              </div>
            </li>

            <li className="flex items-start">
              <div className="flex-shrink-0 text-2xl font-bold text-indigo-500 dark:text-indigo-400 mr-4 mt-1">
                3.
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                  Confirm Identity
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Select the correct character from the dropdown list. Correct
                  tags will place a permanent marker{" "}
                  <CheckCircle className="inline w-4 h-4 text-green-500 dark:text-green-400" />
                  .
                </p>
              </div>
            </li>
          </ol>
        </section>

        {/* CTA Button */}
        <footer className="border-t border-gray-200 dark:border-gray-700 pt-8">
          <div className="flex justify-center">
            <Link
              to="/games"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-semibold px-8 py-3 rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-600/30 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:ring-opacity-50"
            >
              Start Challenge
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </footer>
      </section>
    </main>
  );
};

export default Home;
