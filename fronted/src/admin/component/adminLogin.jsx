import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch } from 'react-redux';
import { loginUser } from '../../authSlicer';
import { useNavigate } from 'react-router';

// 1. Define Zod Schema
const loginSchema = z.object({
  emailId: z.string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters long'),
});

const AdminLogin = () => {
  const [isVisible, setIsVisible] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Animation effect
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // 2. Initialize Hook Form with Zod Resolver
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data) => {
    // Simulate API call
    console.log("Valid Data:", data);
    const response = dispatch(loginUser(data));
    console.log("response: ",response);
    navigate('/admin');
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4">
      <div 
        className={`w-full max-w-md p-8 space-y-8 bg-gray-800 rounded-2xl shadow-2xl transition-all duration-700 ease-out transform ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-indigo-400">DSA Admin</h1>
          <p className="mt-2 text-gray-400">Please sign in to continue</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-4">
            
            {/* Email Field */}
            <div>
              <label htmlFor="emailId" className="block text-sm font-medium text-gray-400 mb-1">Email</label>
              <input
                id="emailId"
                type="email"
                className={`appearance-none rounded-md relative block w-full px-3 py-3 border bg-gray-900 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors ${errors.email ? 'border-red-500' : 'border-gray-700'}`}
                placeholder="admin@example.com"
                {...register("emailId")}
              />
              {errors.emailId && (
                <p className="mt-1 text-sm text-red-400">{errors.emailId.message}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-400 mb-1">Password</label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                className={`appearance-none rounded-md relative block w-full px-3 py-3 border bg-gray-900 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors ${errors.password ? 'border-red-500' : 'border-gray-700'}`}
                placeholder="••••••••"
                {...register("password")}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>
              )}
            </div>
          </div>

         {/* Sign In  */}
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`cursor-pointer group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-transform transform hover:scale-105 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? 'Signing In...' : 'Sign In'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;