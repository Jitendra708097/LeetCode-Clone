import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, NavLink} from 'react-router';
import {loginUser} from "../authSlicer"
import { useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub } from 'react-icons/fa';

const loginSchema = z.object({
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is to weak")
});

function Login() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    dispatch(loginUser(data));
    reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4"> {/* Centering container */}
      <div className="card w-96 bg-base-100 shadow-xl"> {/* Existing card styling */}
        <div className="card-body">
          <h2 className="card-title justify-center text-3xl">Leetcode</h2> {/* Centered title */}
          <form onSubmit={handleSubmit(onSubmit)}>
            
            {/* Email Id field  */}
            <div className="form-control  mt-4">
              <label className="label mb-1">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className={`input input-bordered ${errors.emailId && 'input-error'}`}
                {...register('emailId')}
              />
              {errors.emailId && (
                <span className="text-error">{errors.emailId.message}</span>
              )}
            </div>
            
            {/* password field  */}
            <div className="form-control mt-4">
              <label className="label mb-1">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className={`input input-bordered ${errors.password && 'input-error'}`}
                {...register('password')}
              />
              {errors.password && (
                <span className="text-error">{errors.password.message}</span>
              )}
            </div>
            
            {/* login button  */}
            <div className="form-control mt-6 flex justify-center">
              <button
                type="submit"
                className="btn btn-primary"
              >
                Login
              </button>
            </div>

            
            {/* Social login buttons */}
            <div className="mt-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => window.location.href = 'http://localhost:3000/user/google'}
                className="btn btn-outline w-full flex items-center justify-center gap-2"
              >
                <FcGoogle size={20} /> Continue with Google
              </button>

              <button
                type="button"
                onClick={() => window.location.href = 'http://localhost:3000/user/github'}
                className="btn btn-outline w-full flex items-center justify-center gap-2"
              >
                <FaGithub size={18} /> Continue with GitHub
              </button>
            </div>
          </form>
         
         {/* it re-directs to the sign up page */}
          <div className='text-center mt-4'>
               <span className='font-bold text-sm tracking-wide'>Create an account?{' '} 
                <NavLink to='/signup' className="link link-primary">
                 Sign Up
                </NavLink>
                </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;



