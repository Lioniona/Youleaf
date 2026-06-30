import { NotebookIcon } from "lucide-react"
import { Link } from "react-router"


const NotesNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-6 max-w-md mx-auto text-center" >
        <div className="bg-green-500/10 rounded-full p-8">
            <NotebookIcon className="size-10 text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-white">No Notes Yet</h3>
        <p className="text-base-content/70 text-white">
          Ready to organize your thoughts? Create your first note and start your journey!
        </p>
        <Link to="/create" className="btn bg-green-500 border-none hover:bg-green-600 text-white gap-2">
          Create Your First Note
        </Link>
    </div>
  );
};

export default NotesNotFound