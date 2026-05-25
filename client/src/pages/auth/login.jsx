import React from 'react'
import { useRef } from 'react';

const Login = () => {

    const emailRef = useRef();

    const handleSubmit = async (e) => {}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-lg shadow-2xl p-12 animate-slideUp">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600 text-sm">Enter your email to continue</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-semibold text-gray-800 uppercase tracking-wide">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              ref={emailRef}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all duration-300 hover:border-gray-300"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-md disabled:-translate-y-0"
          >
            Send OTP
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-600">
          Don't have an account?{' '}
          <a href="/signup" className="text-indigo-600 font-semibold hover:text-purple-600 transition-colors duration-300">
            Sign up
          </a>
        </div>
      </div>
    </div>
  )
}

export default Login