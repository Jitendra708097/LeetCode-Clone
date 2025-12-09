

// interface IconButtonProps {
//   children: React.ReactNode;
//   onClick?: () => void;
//   tooltip: string;
// }

const IconButton = ({ children, onClick, tooltip }) => {
  return (
    <div className="relative group">
        <button
          onClick={onClick}
          className="p-2 text-gray-400 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
        >
          {children}
        </button>
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            {tooltip}
        </div>
    </div>
  );
};

export default IconButton;