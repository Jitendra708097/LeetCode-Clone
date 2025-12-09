
import { useEffect, useState } from 'react';
import AIChat from './DsAGuru';
import axiosClient from '../utils/axiosClient';
import { useParams } from 'react-router';



const LeftPanelTab = {
  DESCRIPTION : 'Description',
  SUBMISSIONS : 'Submissions',
  EDITORIAL : 'Editorial',
  SOLUTIONS : 'Solutions',
  AI_CHAT : 'AI Chat',
}

const ProblemDescription = () => {

  const [problem,setProblem] = useState(null);
  const { problemId } = useParams();
  console.log("problemId: ",problemId);
  // this is able to fetch problem from backend using api call 
useEffect(() => {
  const fetchProblem = async () => {
     const response = await axiosClient.get(`/problem/fetch/${problemId}`);
     console.log("Fetch problems: ",response.data);
     setProblem(response.data);
  }
  fetchProblem();
},[]);

return (
  <div className="p-6">
    <h1 className="text-2xl font-bold text-white mb-2">{problem?.title}</h1>
    <div className="flex items-center space-x-4 mb-4">
      <span className="text-sm font-medium text-green-400 bg-green-900/50 px-2.5 py-1 rounded-full">{problem?.difficulty}</span>
        <span className="text-xs text-gray-400 bg-gray-700 px-2 py-1 rounded-md">{problem?.tags}</span>
    </div>
    <div className="prose prose-invert max-w-none text-gray-300">{problem?.description}</div>

  <div className='border border-gray-300 rounded-xl bg-white my-6 overflow-hidden'>
  <div className='bg-gradient-to-r from-green-50 to-blue-50 px-6 py-4 border-b border-gray-200'>
    <h3 className='text-xl font-bold text-gray-800 flex items-center'>
      <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      Examples
    </h3>
  </div>
  
  <div className='p-1'>
    {problem?.visibleTestCases?.map((data, index) => (
      <div key={data.input || index} className='p-5'>
        <div className='flex items-start mb-4'>
          <span className='inline-flex items-center justify-center min-w-8 h-8 bg-green-600 text-white rounded-lg font-bold text-sm mr-3 px-2'>
            {index + 1}
          </span>
          <h4 className='text-lg font-semibold text-gray-800 pt-1'>Example {index + 1}</h4>
        </div>
        
        <div className='space-y-4'>
          {/* Input/Output Container */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <div className='text-gray-600 text-sm font-medium mb-2 flex items-center'>
                <span className='bg-gray-200 rounded px-2 py-0.5 mr-2'>Input</span>
              </div>
              <pre className='bg-gray-100 p-4 rounded-lg border border-gray-300 text-gray-800 text-sm overflow-x-auto whitespace-pre-wrap'>
                {data.input}
              </pre>
            </div>
            
            <div>
              <div className='text-gray-600 text-sm font-medium mb-2 flex items-center'>
                <span className='bg-gray-200 rounded px-2 py-0.5 mr-2'>Output</span>
              </div>
              <pre className='bg-gray-100 p-4 rounded-lg border border-gray-300 text-gray-800 text-sm overflow-x-auto whitespace-pre-wrap'>
                {data.output}
              </pre>
            </div>
          </div>
          
          {/* Explanation */}
          {data.explanation && (
            <div>
              <div className='text-gray-600 text-sm font-medium mb-2 flex items-center'>
                <span className='bg-blue-100 text-blue-800 rounded px-2 py-0.5 mr-2'>Explanation</span>
              </div>
              <div className='bg-blue-50 p-4 rounded-lg border border-blue-100'>
                <p className='text-gray-700 leading-relaxed'>{data.explanation}</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Separator between examples (except last) */}
        {index < Math.min(problem?.visibleTestCases?.length, 2) - 1 && (
          <div className='border-t border-dashed border-gray-300 mt-6 mb-4'></div>
        )}
      </div>
    ))}
  </div>
</div>
  </div>
)};


const Placeholder = ({ title }) => (
    <div className="flex items-center justify-center h-full text-gray-500">
        <p>{title} content will be displayed here.</p>
    </div>
)

const LeftPanel = ({ activeTab, setActiveTab }) => {
  const tabs = Object.values(LeftPanelTab);

  return (
    <div className="bg-[#0d1117] h-full flex flex-col">
      <div className="shrink-0 border-b border-gray-700">
        <nav className="flex space-x-4 px-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`cursor-pointer px-3 py-3 text-sm font-medium transition-colors duration-200
                ${activeTab === tab 
                  ? 'text-white border-b-2 border-orange-500' 
                  : 'text-gray-400 hover:text-white'
                }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
      <div className="grow overflow-y-auto">
        {activeTab === 'Description' && <ProblemDescription />}
        {activeTab === 'AI Chat' && <AIChat />}
        {activeTab === 'Submissions' && <Placeholder title="Submissions" />}
        {activeTab === 'Editorial' && <Placeholder title="Editorial" />}
        {activeTab === 'Solutions' && <Placeholder title="Solutions" />}
      </div>
    </div>
  );
};

export default LeftPanel;