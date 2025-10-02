import Navbar from "components/navbar/Navbar.tsx"
import { Outlet } from "react-router-dom"
import Footer from "components/footer/Footer"

function App() {

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App
