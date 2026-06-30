import { Link } from "react-router"
import { LeafIcon, PlusIcon, SunIcon, MoonIcon } from "lucide-react"
import { useState } from "react"
const Navbar = () => {
  const[darkMode, setDarkMode] = useState(true)
  const toggleTheme = () => {
    setDarkMode(!darkMode)
    document.documentElement.setAttribute("data-theme", darkMode ? "forest" : "light")
  }
  return <header className="bg-base-300 border-b border-base-content/10">
    <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
            <h1 className="flex items-center gap-2 text-3xl font-bold text-green-500 font-mono tracking-tight">
               <span>YouLeaf</span> <LeafIcon className="w-8 h-8 ml-2 text-green-500" />
                </h1>
                <div className="flex items-center gap-4">
                  <button onClick={toggleTheme} className="btn btn-circle">
                    {darkMode ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
                  </button>
                  <Link to="/Create" className="btn bg-green-500 hover:bg-green-600 text-white gap-2">
                    <PlusIcon className="w-5 h-5" />
                    <span>New Note</span>
                  </Link>
                </div>

        </div>
    </div>

  </header>
}

export default Navbar