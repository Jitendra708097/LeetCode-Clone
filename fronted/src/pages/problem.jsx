import  { useState, useEffect } from 'react';
import axiosClient from '../utils/axiosClient';
import { useDispatch,useSelector } from 'react-redux';
import { NavLink } from 'react-router';

const Problem = () => {
  const { user } = useSelector((state) => state.auth);
  const [problems, setProblems] = useState([]);
  const [filters, setFilters] = useState({difficulty: 'all',tag: 'all', status: 'all'});
  const [solvedProblems,setSolvedProblems] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try{
        const { data } = await axiosClient.get('/problem/');
        console.log("Data: "+data);
        setProblems(data);
      } catch (error) {
        console.log("Error in axiosclient: "+error);
      }
    };

    const fetchSolvedProblems = async() => {
      try{
        const { data } = await axiosClient.get('/problem/');
        setSolvedProblems(data);
      }  catch (error) {
        console.log("Error: "+error);
      }
    }
    fetchData();
    if (user) fetchSolvedProblems();
  },[user]);

  





  

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dynamic Programming Problems</h1>
          <p className="text-lg text-gray-600">Practice your problem-solving skills with these challenges</p>
        </header>
        
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                Search Problems
              </label>
              <input
                id="search"
                type="text"
                placeholder="Search for problems or keywords..."
                className="text-gray-800 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
            
            {/* Filter by Difficulty */}
            <div>
              <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Difficulty
              </label>
              <select
                id="difficulty"
                className="text-gray-700 cursor-pointer w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Tags
              </label>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
            {problems.map(problem => (
              <div key={problem._id} className="bg-gray-50 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{problem.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty.charAt(0).toUpperCase() + problem.difficulty.slice(1)}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full`}>
                        {problem.tags}
                      </span>
                  </div>
                </div>
                <div className="px-5 py-3 bg-gray-100 border-t border-gray-200">
                  <NavLink to={`/problemPage/${problem._id}`}  >
                  <button className="cursor-pointer w-full py-2 px-4 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition">
                    Solve Problem
                  </button>
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
          
          {problems.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">No problems found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
        
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Dynamic Programming Problems Collection - Made with React & Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
};

export default Problem;