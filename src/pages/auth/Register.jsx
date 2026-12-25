import { Link } from 'react-router-dom';
import '../../style/page/auth/auth.scss'
import { useState } from 'react';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleRegister = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const password = formData.get('password');
        const confirmPassword = formData.get('confirmPassword');

        if (password !== confirmPassword) {
            alert('Passwords do not match.');
            return;
        }

        // TODO: Connect registration API here.
        console.log('Registration form submitted');
    };

    return (
        <section className="auth-page">
            <div className="auth-container">

                {/* Left Side - Image */}
                <div className="auth-visual register-visual">
                    <div className="auth-visual-overlay">

                        <Link to="/" className="auth-brand">
                            <span className="brand-symbol">V</span>

                            <span>VELORA.</span>
                        </Link>

                        <div className="auth-visual-content">
                            <span className="eyebrow">DISCOVER YOUR STYLE</span>

                            <h1>
                                Make every
                                <br />
                                outfit count.
                            </h1>

                            <p>
                                Create your account and explore a collection
                                designed for modern everyday living.
                            </p>
                        </div>

                        <span className="auth-visual-footer">
                            MODERN CLOTHING · TIMELESS STYLE
                        </span>

                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="auth-form-wrapper register-form-wrapper">

                    <div className="auth-form-header">

                        <Link to="/" className="auth-mobile-brand">
                            <span className="brand-symbol">V</span>

                            <span>VELORA.</span>
                        </Link>

                        <span className="auth-eyebrow">GET STARTED</span>

                        <h2>Create an account</h2>

                        <p>
                            Join us and discover your new favorite style.
                        </p>

                    </div>

                    <form className="auth-form" onSubmit={handleRegister}>

                        <div className="auth-field">
                            <label htmlFor="register-name">Full Name</label>

                            <input
                                id="register-name"
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label htmlFor="register-email">Email Address</label>

                            <input
                                id="register-email"
                                type="email"
                                name="email"
                                placeholder="Enter your email address"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label htmlFor="register-password">Password</label>

                            <div className="auth-password-wrapper">
                                <input
                                    id="register-password"
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    minLength="8"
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

                            <span className="auth-field-hint">
                                Use at least 8 characters.
                            </span>
                        </div>

                        <div className="auth-field">
                            <label htmlFor="register-confirm-password">
                                Confirm Password
                            </label>

                            <div className="auth-password-wrapper">
                                <input
                                    id="register-confirm-password"
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    autoComplete="new-password"
                                    minLength="8"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                    aria-label={
                                        showConfirmPassword
                                            ? 'Hide password'
                                            : 'Show password'
                                    }
                                >
                                    <i
                                        className={
                                            showConfirmPassword
                                                ? 'ri-eye-off-line'
                                                : 'ri-eye-line'
                                        }
                                    />
                                </button>
                            </div>
                        </div>

                        <label className="auth-checkbox auth-terms-checkbox">
                            <input type="checkbox" required />

                            <span>
                                I agree to the
                                <Link to="/terms"> Terms of Service</Link>
                                {' '}and{' '}
                                <Link to="/privacy"> Privacy Policy</Link>.
                            </span>
                        </label>

                        <button type="submit" className="auth-submit-button">
                            Create Account
                            <i className="ri-arrow-right-line" />
                        </button>

                    </form>

                    <div className="auth-switch">
                        Already have an account?
                        <Link to="/login"> Sign in</Link>
                    </div>

                </div>
            </div>
        </section>
    );
}