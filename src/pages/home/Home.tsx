import { ArrowRight, Zap, Lightbulb, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <div className="flex items-center justify-center p-4 sm:p-8">
        <div className="max-w-4xl w-full bg-white p-8 lg:p-12">
          <header className="text-center mb-10">
            <Zap className="w-10 h-10 text-indigo-600 mx-auto mb-4" />
            <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              Photo Tagging Challenge
            </h1>
            <p className="text-lg text-gray-500 mt-2">
              Test your visual speed and accuracy. Ready to find the hidden targets?
            </p>
          </header>

          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-100 pb-3 mb-6 flex items-center">
              <Lightbulb className="w-5 h-5 text-indigo-600 mr-2" />
              How It Works:
            </h2>

            <ol className="space-y-6">

              <li className="flex items-start">
                <span className="text-2xl font-bold text-indigo-500 mr-4 mt-0.5">1.</span>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">Locate the Targets</h3>
                  <p className="text-gray-600">
                    A complex image filled with characters (like Waldo, The Wizard, Wilma, etc.) will be presented. Your goal is to <strong>find and tag them all</strong>.
                  </p>
                </div>
              </li>

              <li className="flex items-start">
                <span className="text-2xl font-bold text-indigo-500 mr-4 mt-0.5">2.</span>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">Mark the Spot</h3>
                  <p className="text-gray-600">
                    <strong>Click on the image</strong> where you believe a character is hiding. A targeting box will appear ready for verification.
                  </p>
                </div>
              </li>

              <li className="flex items-start">
                <span className="text-2xl font-bold text-indigo-500 mr-4 mt-0.5">3.</span>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">Confirm Identity</h3>
                  <p className="text-gray-600">
                    Select the correct character from the dropdown list. Correct tags will place a permanent marker (<CheckCircle className="w-4 h-4 inline text-green-500" />).
                  </p>
                </div>
              </li>
            </ol>
          </div>
          
          <div className="pt-6 border-t border-gray-100">
            <div className="flex justify-center">
                <Link to={'/games'}
                    className="bg-indigo-600 text-white font-semibold text-xl px-10 py-3 rounded-xl shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition duration-300 transform hover:translate-y-[-2px] flex items-center"
                >
                    Start Challenge
                    <ArrowRight className="w-6 h-6 ml-3" />
                </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home;
