
import  { useState, useEffect, useRef } from 'react';
import { ICONS, SAMPLE_CODE } from './constants';
import IconButton from './iconButton';
import Monaco from '../utils/monacoEditor';


const Language = {
  CPP : 'C++',
  JAVA : 'Java',
  PYTHON : 'Python',
  JAVASCRIPT : 'JavaScript',
}

const LanguageSelector = ({ selected, onSelect }) => {
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [wrapperRef]);
    
    const handleSelect = (lang) => {
        onSelect(lang);
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={wrapperRef}>
            <button onClick={() => setIsOpen(!isOpen)} className="cursor-pointer bg-gray-700 hover:bg-gray-600 text-white font-medium py-1.5 px-3 rounded-md text-sm flex items-center">
                {selected}
                <svg className={`w-4 h-4 ml-2 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            {isOpen && (
                <div className="absolute top-full mt-2 w-40 bg-gray-800 border border-gray-700 rounded-md shadow-lg z-10">
                    {Object.values(Language).map(lang => (
                        <button key={lang} onClick={() => handleSelect(lang)} className="cursor-pointer block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700">
                            {lang}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

const CodeEditor = ({isFullScreen, onFullScreenToggle}) => {
  const [language, setLanguage] = useState('JAVASCRIPT');
  const [code, setCode] = useState(SAMPLE_CODE['JAVASCRIPT']);
  const [customInput, setCustomInput] = useState("nums = [2,7,11,15], target = 9");
  const [activeTab, setActiveTab] = useState('testcase');

  useEffect(() => {
    setCode(SAMPLE_CODE[language]);
  }, [language]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
        // can show a toast notification here
        console.log('Code copied to clipboard');
    }).catch(err => {
        console.error('Failed to copy code: ', err);
    });
  };

  return (
    <div className="flex flex-col h-full bg-[#161b22]">
      <div className="flex items-center justify-between p-2 border-b border-gray-700 flex-shrink-0">
        <LanguageSelector selected={language} onSelect={setLanguage} />
        <div className="flex items-center space-x-2">
            <IconButton tooltip="Copy Code" onClick={handleCopy}>{ICONS.COPY}</IconButton>
            <IconButton tooltip={isFullScreen ? "Exit Full Screen" : "Full Screen"} onClick={onFullScreenToggle}>
                {isFullScreen ? ICONS.EXIT_FULLSCREEN : ICONS.FULLSCREEN}
            </IconButton>
            <IconButton tooltip="Settings">{ICONS.SETTINGS}</IconButton>
        </div>
      </div>
      
      <div className="flex-grow overflow-auto">
        {/* <textarea
          className="w-full h-full p-4 bg-transparent text-gray-300 font-mono text-sm leading-6 resize-none outline-none"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck="false"
        /> */}
        <Monaco></Monaco>
      </div>

      <div className="flex-shrink-0 border-t border-gray-700 bg-[#0d1117]">
        <div className="flex border-b border-gray-700">
             <button onClick={() => setActiveTab('testcase')} className={`cursor-pointer px-4 py-2 text-sm font-medium ${activeTab === 'testcase' ? 'bg-[#161b22] text-white' : 'text-gray-400 hover:bg-gray-800'}`}>Testcase</button>
             <button onClick={() => setActiveTab('result')} className={`cursor-pointer px-4 py-2 text-sm font-medium ${activeTab === 'result' ? 'bg-[#161b22] text-white' : 'text-gray-400 hover:bg-gray-800'}`}>Result</button>
        </div>
        <div className="p-3">
        {activeTab === 'testcase' ? (
             <textarea 
                className="w-full h-20 p-2 bg-[#161b22] border border-gray-700 rounded-md text-sm font-mono text-gray-300 resize-none outline-none focus:ring-1 focus:ring-blue-500"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
             />
        ) : (
            <div className="h-20 p-2 bg-[#161b22] border border-gray-700 rounded-md text-sm text-gray-400">
                Run code to see the result.
            </div>
        )}
        </div>
        <div className="flex items-center justify-end p-2 bg-[#0d1117] space-x-3">
          <button className="cursor-pointer bg-gray-700 hover:bg-gray-600 text-white font-medium py-1.5 px-4 rounded-md text-sm">Run</button>
          <button className="cursor-pointer bg-green-600 hover:bg-green-700 text-white font-medium py-1.5 px-4 rounded-md text-sm">Submit</button>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
