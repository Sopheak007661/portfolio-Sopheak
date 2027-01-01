import React, { useState } from 'react';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

function Login_Page({ checking, setCheck }) {
    // true = Sign up form, false = Login form
    const [isSignup, setIsSignup] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    function handle() {
        setIsSignup((v) => !v);
        setErrors({});
        setMessage('');
    }

    function onChange(e) {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
    }

    function validate() {
        const err = {};
        if (isSignup && form.username.trim().length < 3) err.username = 'Username must be at least 3 characters';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Enter a valid email address';
        if (form.password.length < 8) err.password = 'Password must be at least 8 characters';
        if (isSignup && form.confirm !== form.password) err.confirm = 'Passwords do not match';
        return err;
    }

    async function onSubmit(e) {
        e.preventDefault();
        const err = validate();
        setErrors(err);
        setMessage('');
        if (Object.keys(err).length) return;

        setLoading(true);
        try {
            // TODO: replace with your real request, e.g.
            // await fetch(isSignup ? '/api/signup' : '/api/login', { method: 'POST', ... })
            await new Promise((r) => setTimeout(r, 800));
            setMessage(isSignup ? 'Account created' : 'Signed in');
        } catch {
            setMessage('Something went wrong. Try again.');
        } finally {
            setLoading(false);
        }
    }

    function onGoogle() {
        // TODO: connect Google sign-in, e.g. window.location.href = '/auth/google'
        setMessage('Opening Google…');
    }

    // Inline styles on purpose: they beat any global input/checkbox CSS in your site
    const inputStyle = (name) => ({
        ...Style.input,
        borderColor: errors[name] ? '#ef4444' : '#c9d6ea',
    });

    return (
        <div className='pb-20'>
            <div className='text-md font-bold text-[#0088FF] p-5'>
                <NavLink to='/' className='border-b-2 border-[#0088FF] text-[12px]'>
                    Back home
                </NavLink>
            </div>

            {/* login form */}
            <div
                className={`mx-auto w-full max-w-5xl rounded-3xl p-3 md:p-6 shadow-lg transition-all duration-300 `}
            >
                <div className='grid overflow-hidden rounded-2xl md:grid-cols-2'>
                    {/* left: form */}
                    <div className='flex flex-col justify-center gap-6 p-6 sm:p-10'>
                        <div>
                            <h1 className='text-4xl font-bold text-[#0088FF] font-mono'>
                                {isSignup ? 'Sign up' : 'Login'}
                            </h1>
                            <h3 className='mt-1'>
                                {isSignup ? 'Create your account to get started' : 'Welcome back to my service'}
                            </h3>
                        </div>

                        <button
                            type='button'
                            onClick={onGoogle}
                            className='flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-gray-300 py-3 font-semibold  transition hover:border-[#0088FF] hover:shadow-md hover:bg-black/20'
                        >
                            <FaGoogle className='' />
                            Continue with Google
                        </button>

                        <div className='flex items-center gap-3 text-sm '>
                            <span className='h-px flex-1 ' />
                            or use email
                            <span className='h-px flex-1' />
                        </div>

                        <form onSubmit={onSubmit} noValidate className='flex flex-col gap-4'>
                            {isSignup && (
                                <label style={Style.label}>
                                    Username
                                    <input
                                        name='username'
                                        type='text'
                                        autoComplete='username'
                                        value={form.username}
                                        onChange={onChange}
                                        style={inputStyle('username')}
                                    />
                                    {errors.username && <span style={Style.error}>{errors.username}</span>}
                                </label>
                            )}

                            <label style={Style.label}>
                                Email
                                <input
                                    name='email'
                                    type='email'
                                    autoComplete='email'
                                    placeholder='name@example.com'
                                    value={form.email}
                                    onChange={onChange}
                                    style={inputStyle('email')}
                                />
                                {errors.email && <span style={Style.error}>{errors.email}</span>}
                            </label>

                            <label style={Style.label}>
                                Password
                                <div className='relative'>
                                    <input
                                        name='password'
                                        type={showPass ? 'text' : 'password'}
                                        autoComplete={isSignup ? 'new-password' : 'current-password'}
                                        value={form.password}
                                        onChange={onChange}
                                        style={{ ...inputStyle('password'), paddingRight: '44px' }}
                                    />
                                    <button
                                        type='button'
                                        onClick={() => setShowPass((v) => !v)}
                                        aria-label={showPass ? 'Hide password' : 'Show password'}
                                        className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer  hover:text-[#0088FF]'
                                    >
                                        {showPass ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>
                                {errors.password && <span style={Style.error}>{errors.password}</span>}
                            </label>

                            {isSignup && (
                                <label style={Style.label}>
                                    Confirm password
                                    <input
                                        name='confirm'
                                        type={showPass ? 'text' : 'password'}
                                        autoComplete='new-password'
                                        value={form.confirm}
                                        onChange={onChange}
                                        style={inputStyle('confirm')}
                                    />
                                    {errors.confirm && <span style={Style.error}>{errors.confirm}</span>}
                                </label>
                            )}

                            <div className='flex items-center justify-between text-sm '>
                                <label className='flex cursor-pointer items-center gap-2 '>
                                    <input type='checkbox' className='cursor-pointer bg-white' />
                                    {isSignup ? 'Remember me' : 'Keep me signed in'}
                                </label>
                                {!isSignup && (
                                    <NavLink to='/forgot' className='text-[#0088FF] hover:underline'>
                                        Forgot password?
                                    </NavLink>
                                )}
                            </div>

                            <button
                                type='submit'
                                disabled={loading}
                                style={Style.submit}
                                className='transition hover:brightness-110 active:scale-[.99] disabled:opacity-60'
                            >
                                {loading ? 'Please wait…' : isSignup ? 'Sign up' : 'Login'}
                            </button>

                            {message && (
                                <p role='status' aria-live='polite' className='text-center text-sm'>
                                    {message}
                                </p>
                            )}
                        </form>

                        <p className='text-center text-sm font-bold '>
                            {isSignup ? 'Already have an account? ' : 'New here? '}
                            <button type='button' onClick={handle} style={Style.a} className='cursor-pointer'>
                                {isSignup ? 'Login' : 'Sign up'}
                            </button>
                        </p>
                    </div>

                    {/* right: illustration panel */}
                    <div
                        className='relative hidden items-center justify-center overflow-hidden p-10 md:flex'
                        style={Style.panel}
                    >
                        <div className='absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10' />
                        <div className='absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-white/10' />
                        <div className='relative z-10 flex flex-col items-center gap-6 text-center text-white'>
                            <div className='grid h-64 w-64 place-items-center rounded-full bg-white shadow-2xl'>
                                <img
                                    className='h-48 w-48 object-contain'
                                    src='https://i.ibb.co/zTvjcT07/Login-pic.webp'
                                    alt='Login illustration'
                                />
                            </div>
                            <div>
                                <h2 className='text-2xl font-bold'>
                                    {isSignup ? 'Join PSP DEV' : 'Good to see you again'}
                                </h2>
                                <p className='mt-1 text-sm text-white/80'>Welcome to my service</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const Style = {
    label: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        fontSize: '14px',
        fontWeight: 500,
    },
    input: {
        width: '100%',
        padding: '12px',
        border: '1px solid #c9d6ea',
        borderRadius: '10px',
        color:'black',
        outline: 'none',
    },
    error: {
        fontSize: '12px',
        color: '#dc2626',
    },
    submit: {
        background: '#0088FF',
        color: '#ffffff',
        padding: '12px 10px',
        width: '100%',
        borderRadius: '10px',
        fontWeight: 600,
        cursor: 'pointer',
    },
    checkbox: {
        width: '16px',
        height: '16px',
        accentColor: '#0088FF',
        cursor: 'pointer',
    },
    a: {
        color: '#0088FF',
        borderBottom: '1px solid #0088FF',
    },
    panel: {
        background: 'linear-gradient(150deg, #0088FF 0%, #0057b8 100%)',
    },
};

export default Login_Page;