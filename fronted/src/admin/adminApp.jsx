
import { useState, useCallback, useEffect } from 'react';
import { ProblemListPage } from './component/problemListPage';
import { ProblemFormPage } from './component/problemFormPage';
import { MOCK_PROBLEMS } from './constant';
import axiosClient from '../utils/axiosClient';


function AdminApp() {
  const [currentPage, setCurrentPage] = useState('list');
  const [problems, setProblems] = useState([]);
  const [editingProblemId, setEditingProblemId] = useState(null);

  // this function is fetching all problems from database to fronted working properly 
  useEffect(() => {
    const fetchData = async() => {
      const response = await axiosClient.get('/problem/');
      console.log("response: ",response);
      setProblems(response.data);
    }
    fetchData();
  },[])


  const handleLogout = useCallback(() => {
    localStorage.removeItem('isLoggedIn');
  }, []);

  const navigateToForm = useCallback((id) => {
    setEditingProblemId(id);
    setCurrentPage('form');
  }, []);

  const navigateToList = useCallback(() => {
    setEditingProblemId(null);
    setCurrentPage('list');
  }, []);

  const handleSaveProblem = useCallback(async(problemToSave) => {
    console.log("pr: ",problemToSave);
    await axiosClient.post('/problem/create',{
          title: problemToSave.name,
          tags:problemToSave.tags,
          difficulty: problemToSave.difficulty,
          description: "sdhrthdgfbd",
          visibleTestCases: problemToSave.visibleTestCases,
          hiddenTestCases: problemToSave.hiddenTestCases,
          startCode: [{}],
          referenceSolution: [{}],
          problemCreator: 'sgfr165'
    })
    setProblems(prevProblems => {
      const exists = prevProblems.some(p => p.id === problemToSave.id);
      if (exists) {
        return prevProblems.map(p => p.id === problemToSave.id ? problemToSave : p);
      }
      return [...prevProblems, problemToSave];
    });
    navigateToList();
  }, [navigateToList]);

  const handleDeleteProblem = useCallback((id) => {
    setProblems(prevProblems => prevProblems.filter(p => p.id !== id));
  }, []);
  
  const problemToEdit = problems.find(p => p.id === editingProblemId) || null;


  return (
    <main>
      {currentPage === 'list' && (
        <ProblemListPage
          problems={problems}
          onAdd={() => navigateToForm(null)}
          onEdit={navigateToForm}
          onDelete={handleDeleteProblem}
          onLogout={handleLogout}
        />
      )}
      {currentPage === 'form' && (
        <ProblemFormPage
          problemToEdit={problemToEdit}
          onSave={handleSaveProblem}
          onCancel={navigateToList}
        />
      )}
    </main>
  );
}

export default AdminApp;