
import CodeEditor from './codeEditor';


const RightPanel = ({ isFullScreen, onFullScreenToggle }) => {
  return (
    <div className="bg-[#0d1117] h-full flex flex-col">
      <CodeEditor isFullScreen={isFullScreen} onFullScreenToggle={onFullScreenToggle}/>
    </div>
  );
};

export default RightPanel;