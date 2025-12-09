
import { useState } from 'react';
import LeftPanel from './leftPanel';
import RightPanel from './rightPanel';

const ProblemPage = () => {
  const [activeTab, setActiveTab] = useState('Description');
  const [isFullScreen, setIsFullScreen] = useState(false);

  // This is a simplified split-pane implementation.
  // In a real app, you might use a library for a draggable splitter.
  return (
    <div className="flex h-screen w-full flex-col">
      {/* A simplified header */}
      {!isFullScreen && (
          <header className="flex h-12 shrink-0 items-center justify-between border-b border-gray-700 bg-[#161b22] px-4">
            <div className="text-lg font-bold text-white">Code With Me</div>
            <div className="text-sm text-gray-400">Problem Page</div>
          </header>
      )}
      <div className="flex grow overflow-hidden">
        {!isFullScreen && (
          <div className="w-1/2 shrink-0 overflow-y-auto border-r border-gray-700">
            <LeftPanel activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        )}
        <div className={`grow transition-all duration-300 ${isFullScreen ? 'w-full' : 'w-1/2'}`}>
          <RightPanel isFullScreen={isFullScreen} onFullScreenToggle={() => setIsFullScreen(prev => !prev)} />
        </div>
      </div>
    </div>
  );
};

export default ProblemPage;