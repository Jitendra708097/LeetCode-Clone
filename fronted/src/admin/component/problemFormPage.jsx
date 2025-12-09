import { useState, useEffect, useMemo } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronLeftIcon, PlusIcon, TrashIcon } from './icons';
import axiosClient from '../../utils/axiosClient';
import { BLANK_PROBLEM, LANGUAGES } from '../constant';

// --- Zod Schema ---
const testCaseSchema = z.object({
  input: z.string().min(1, 'Input is required'),
  output: z.string().min(1, 'Expected output is required'),
  explanation: z.string().min(2,'Explanation of Examples are required.'),
});

const codeSnippetSchema = z.object({
 startCode: z.string().optional(),
 referenceSolution: z.string().optional(),
});

const problemSchema = z.object({
  title: z.string().min(3, 'Problem name must be at least 3 characters'),
  description: z.string().min(4,'Description is required for problem.'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  tags: z.string().min(1, 'At least one tag is required'),
  visibleTestCases: z.array(testCaseSchema).optional(),
  hiddenTestCases: z.array(testCaseSchema).optional(),
  // We use z.record to allow dynamic keys based on language IDs
  startCode: z.record(z.string(), codeSnippetSchema), 
});

const Difficulty = {
  Easy: 'Easy',
  Medium: 'Medium',
  Hard: 'Hard',
};

// --- Components ---

const CodeInput = ({ value, onChange, placeholder, name }) => (
  <textarea
    name={name}
    value={value || ''}
    onChange={onChange}
    placeholder={placeholder}
    className="w-full h-48 p-3 font-mono text-sm bg-gray-900 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
  />
);

const TestCaseItem = ({ index, register, onRemove, fieldPrefix, errors }) => {
  return (
    <div className="mb-4 p-4 bg-gray-700 rounded-md">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-300">Test Case {index + 1}</span>
        <button
          type="button"
          onClick={onRemove}
          className="cursor-pointer text-red-400 hover:text-red-300"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-300 mb-1">Input</label>
          <textarea
            {...register(`${fieldPrefix}.${index}.input`)}
            className={`w-full p-2 bg-gray-600 border rounded-md rows-3 ${errors?.[index]?.input ? 'border-red-500' : 'border-gray-500'}`}
            rows={3}
          />
          {errors?.[index]?.input && <span className="text-xs text-red-400">{errors[index].input.message}</span>}
        </div>
        <div>
          <label className="block text-sm text-gray-300 mb-1">Expected Output</label>
          <textarea
            {...register(`${fieldPrefix}.${index}.output`)}
            className={`w-full p-2 bg-gray-600 border rounded-md rows-3 ${errors?.[index]?.output ? 'border-red-500' : 'border-gray-500'}`}
            rows={3}
          />
          {errors?.[index]?.output && <span className="text-xs text-red-400">{errors[index].output.message}</span>}
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">Explanation</label>
          <textarea
            {...register(`${fieldPrefix}.${index}.explanation`)}
            className={`w-full p-2 bg-gray-600 border rounded-md rows-3 ${errors?.[index]?.explanation ? 'border-red-500' : 'border-gray-500'}`}
            rows={3}
          />
          {errors?.[index]?.explanation&& <span className="text-xs text-red-400">{errors[index].explanation.message}</span>}
        </div>
      </div>
    </div>
  );
};

export const ProblemFormPage = ({ problemToEdit, onSave, onCancel }) => {
  const [currentLanguage, setCurrentLanguage] = useState(LANGUAGES[0]?.id || 'javascript');
  const [isVisible, setIsVisible] = useState(false);

  // Helper to parse JSON strings safely
  const parseJsonSafe = (data) => {
    if (Array.isArray(data)) return data;
    try {
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  };

  // Prepare default values
  const defaultValues = useMemo(() => {
    const initial = problemToEdit || BLANK_PROBLEM;
    
    // Ensure code object has keys for all languages to prevent uncontrolled inputs
    const mergedCode = {};
    LANGUAGES.forEach(lang => {
        mergedCode[lang.id] = initial.code?.[lang.id] || { startCode: '',referenceSolution: '' };
    });

    return {
      name: initial.name || '',
      difficulty: initial.difficulty || 'Easy',
      tags: Array.isArray(initial.tags) ? initial.tags.join(', ') : (initial.tags || ''),
      visibleTestCases: parseJsonSafe(initial.visibleTestCases),
      hiddenTestCases: parseJsonSafe(initial.hiddenTestCases),
      startCode: mergedCode
    };
  }, [problemToEdit]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(problemSchema),
    defaultValues,
  });

  // Use Field Arrays for dynamic lists
  const { fields: visibleFields, append: appendVisible, remove: removeVisible } = useFieldArray({
    control,
    name: 'visibleTestCases',
  });

  const { fields: hiddenFields, append: appendHidden, remove: removeHidden } = useFieldArray({
    control,
    name: 'hiddenTestCases',
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const onSubmit = async (data) => {
    // Transform data back to backend format
    console.log("add problem data: ",data);
    const finalProblem = {
      ...data,
      id: problemToEdit?.id || undefined, // Backend usually handles ID generation for new creates
      tags: data.tags.split(',').map(tag => tag.trim()).filter(Boolean),
      // Convert arrays back to JSON strings if your backend requires strings
      visibleTestCases: JSON.stringify(data.visibleTestCases),
      hiddenTestCases: JSON.stringify(data.hiddenTestCases),
    };

    try {
      if (problemToEdit) {
        await axiosClient.put(`/problem/update/${problemToEdit._id}`, finalProblem);
      } else {
        await axiosClient.post('/problem/create', finalProblem);
      }
      onSave(finalProblem);
      console.log('Saved:', finalProblem);
    } catch (error) {
      console.error('Error saving problem:', error);
      alert('Failed to save problem.');
    }
  };

  const pageTitle = problemToEdit ? 'Edit Problem' : 'Create New Problem';

  return (
    <div className={`min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <button onClick={onCancel} type="button" className="cursor-pointer flex items-center gap-2 text-indigo-400 hover:text-indigo-300 mb-4 transition-colors">
            <ChevronLeftIcon />
            Back to Problems
          </button>
          <h1 className="text-4xl font-bold text-white">{pageTitle}</h1>
          <p className="text-gray-400 mt-1">Fill out the details for the programming challenge.</p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Problem Details Section */}
          <div className="p-6 bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-indigo-300">Problem Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">Problem Name</label>
                <input 
                  type="text" 
                  id="title" 
                  {...register("title")} 
                  className={`w-full px-3 py-2 bg-gray-700 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.name ? 'border-red-500' : 'border-gray-600'}`} 
                />
                {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title.message}</p>}
              </div>
              <div>
                <label htmlFor="difficulty" className="block text-sm font-medium text-gray-300 mb-1">Difficulty</label>
                <select 
                  id="difficulty" 
                  {...register("difficulty")} 
                  className="cursor-pointer w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {Object.values(Difficulty).map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                {errors.difficulty && <p className="text-red-400 text-sm mt-1">{errors.difficulty.message}</p>}
              </div>
              <div className="md:col-span-2">
                <label htmlFor="tags" className="block text-sm font-medium text-gray-300 mb-1">Tags (comma-separated)</label>
                <input 
                  type="text" 
                  id="tags" 
                  {...register("tags")} 
                  className={`w-full px-3 py-2 bg-gray-700 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.tags ? 'border-red-500' : 'border-gray-600'}`} 
                  placeholder="Arrays, Dynamic Programming, String"
                />
                {errors.tags && <p className="text-red-400 text-sm mt-1">{errors.tags.message}</p>}
              </div>

              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                <textarea 
                  type="text" 
                  id="description" 
                  {...register("description")} 
                  className={`w-full h-30 px-3 py-2 bg-gray-700 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.description ? 'border-red-500' : 'border-gray-600'}`} 
                />
                {errors.description && <p className="text-red-400 text-sm mt-1">{errors.description.message}</p>}
              </div>
            </div>
          </div>

          {/* Test Cases Section */}
          <div className="p-6 bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-indigo-300">Test Cases</h2>
            
            {/* Visible Test Cases */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-300">Visible Test Cases</h3>
                <button
                  type="button"
                  onClick={() => appendVisible({ input: '', output: '' })}
                  className="cursor-pointer flex items-center gap-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-700 rounded-md text-sm transition-colors"
                >
                  <PlusIcon className="w-4 h-4" />
                  Add Test Case
                </button>
              </div>
              
              {visibleFields.map((field, index) => (
                <TestCaseItem
                  key={field.id}
                  index={index}
                  register={register}
                  onRemove={() => removeVisible(index)}
                  fieldPrefix="visibleTestCases"
                  errors={errors.visibleTestCases}
                />
              ))}
              {visibleFields.length === 0 && <p className="text-gray-500 italic text-sm">No visible test cases added.</p>}
            </div>

            {/* Hidden Test Cases */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-300">Hidden Test Cases</h3>
                <button
                  type="button"
                  onClick={() => appendHidden({ input: '', output: '' })}
                  className="cursor-pointer flex items-center gap-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-700 rounded-md text-sm transition-colors"
                >
                  <PlusIcon className="w-4 h-4" />
                  Add Test Case
                </button>
              </div>
              
              {hiddenFields.map((field, index) => (
                <TestCaseItem
                  key={field.id}
                  index={index}
                  register={register}
                  onRemove={() => removeHidden(index)}
                  fieldPrefix="hiddenTestCases"
                  errors={errors.hiddenTestCases}
                />
              ))}
              {hiddenFields.length === 0 && <p className="text-gray-500 italic text-sm">No hidden test cases added.</p>}
            </div>
          </div>
          
          {/* Code Snippets Section */}
          <div className="p-6 bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-indigo-300">Code Snippets</h2>
            <div className="border-b border-gray-700 mb-4">
              <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
                {LANGUAGES.map(lang => (
                  <button 
                    key={lang.id} 
                    type="button" 
                    onClick={() => setCurrentLanguage(lang.id)} 
                    className={`cursor-pointer whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${currentLanguage === lang.id ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'}`}
                  >
                    {lang.name}
                  </button>
                ))}
              </nav>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Initial Code */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Initial Code ({currentLanguage})</label>
                <Controller
                  name={`code.${currentLanguage}.startCode`}
                  control={control}
                  render={({ field }) => (
                    <CodeInput 
                      value={field.value} 
                      onChange={field.onChange} 
                      name={field.name}
                      placeholder={`Initial code for ${currentLanguage}...`} 
                    />
                  )}
                />
              </div>

              {/* Reference Solution */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Reference Solution ({currentLanguage})</label>
                <Controller
                  name={`code.${currentLanguage}.referenceSolution`}
                  control={control}
                  render={({ field }) => (
                    <CodeInput 
                      value={field.value} 
                      onChange={field.onChange} 
                      name={field.name}
                      placeholder={`Reference solution for ${currentLanguage}...`} 
                    />
                  )}
                />
              </div>
            </div>
          </div>
          
          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-4">
            <button 
              type="button" 
              onClick={onCancel} 
              className="cursor-pointer px-6 py-2 rounded-md bg-gray-600 hover:bg-gray-500 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`cursor-pointer px-6 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 transition-colors flex items-center ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? 'Saving...' : 'Save Problem'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};