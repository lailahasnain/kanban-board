import { FiHome, FiUser, FiHelpCircle } from "react-icons/fi";
import { RxScissors } from "react-icons/rx";
import { LuFilePen } from "react-icons/lu";
import logoIcon from "../../assets/icon.png";

type Props = { onCreateClick: () => void };

const Sidebar = ({ onCreateClick }: Props) => {
  return (
    <aside
      className="fixed left-0 top-0 bottom-0 w-14 flex flex-col items-center py-4 gap-5 z-20"
      style={{ backgroundColor: "rgba(255,255,255,0.55)", backdropFilter: "blur(12px)" }}
      aria-label="Main navigation"
    >
      <div className="w-7 h-7 flex items-center justify-center">
        <img src={logoIcon} alt="Joby logo" className="w-6 h-6 object-contain" />
      </div>
      <nav className="flex flex-col items-center gap-3 mt-2">
        <button aria-label="Home" className="p-2 rounded-lg text-gray-600 hover:text-gray-900 transition-colors">
          <FiHome size={17} />
        </button>
        <button aria-label="Profile" className="p-2 rounded-lg text-gray-600 hover:text-gray-900 transition-colors">
          <FiUser size={17} />
        </button>
        <button aria-label="Tools" className="p-2 rounded-lg text-gray-600 hover:text-gray-900 transition-colors">
          <RxScissors size={17} />
        </button>
        <button aria-label="Create new order" onClick={onCreateClick} className="p-2 rounded-lg bg-white text-gray-800 shadow-sm transition-colors">
          <LuFilePen size={17} />
        </button>
      </nav>
      <div className="mt-auto">
        <button aria-label="Help" className="p-2 rounded-full border border-gray-400 text-gray-600 hover:text-gray-900 transition-colors">
          <FiHelpCircle size={17} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
