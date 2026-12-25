import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../style/page/auth/auth.scss'

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = (event) => {
        event.preventDefault();

        // TODO: Connect login API here.
        console.log('Login form submitted');
    };

    return (
        <section className="auth-page">
            <div className="auth-container">

                {/* Left Side - Image */}
                <div className="auth-visual login-visual">
                    <div className="auth-visual-overlay">
                        <Link to="/" className="auth-brand">
                            <span className="brand-symbol">V</span>
                            <span>VELORA.</span>
                        </Link>

                        <div className="auth-visual-content">
                            <span className="auth-eyebrow">WELCOME BACK</span>

                            <h1>
                                Style is a way
                                <br />
                                to express yourself.
                            </h1>

                            <p>
                                Discover timeless fashion and find pieces
                                that reflect your unique personality.
                            </p>
                        </div>

                        <span className="auth-visual-footer">
                            MODERN CLOTHING · TIMELESS STYLE
                        </span>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="auth-form-wrapper">

                    <div className="auth-form-header">
                        <Link to="/" className="auth-mobile-brand">
                            <span className="brand-symbol">V</span>
                            <span>VELORA.</span>
                        </Link>

                        <span className="auth-eyebrow">YOUR ACCOUNT</span>

                        <h2>Welcome back</h2>

                        <p>
                            Enter your details to access your account.
                        </p>
                    </div>

                    <form className="auth-form" onSubmit={handleLogin}>

                        <div className="auth-field">
                            <label htmlFor="login-email">Email Address</label>

                            <input
                                id="login-email"
                                type="email"
                                placeholder="Enter your email address"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <div className="auth-label-row">
                                <label htmlFor="login-password">Password</label>

                                <Link to="/forgot-password">
                                    Forgot password?
                                </Link>
                            </div>

                            <div className="auth-password-wrapper">
                                <input
                                    id="login-password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    <i
                                        className={
                                            showPassword
                                                ? 'ri-eye-off-line'
                                                : 'ri-eye-line'
                                        }
                                    />
                                </button>
                            </div>
                        </div>

                        <div className="auth-options">
                            <label className="auth-checkbox">
                                <input type="checkbox" />
                                <span>Remember me</span>
                            </label>
                        </div>

                        <button type="submit" className="auth-submit-button">
                            Sign In
                            <i className="ri-arrow-right-line" />
                        </button>

                    </form>

                    <div className="auth-switch">
                        Don't have an account?
                        <Link to="/register"> Create account</Link>
                    </div>

                    <div className="auth-bottom-text">
                        By continuing, you agree to our
                        <Link to="/terms"> Terms of Service</Link>
                        {' '}and{' '}
                        <Link to="/privacy"> Privacy Policy</Link>.
                    </div>

                </div>
            </div>
        </section>
    );
}