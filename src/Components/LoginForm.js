import React, { useState, useEffect } from 'react';
import '../CSSstyles/LoginForm.css';
import { useNavigate } from 'react-router-dom';

function LoginForm() {
    const [loginMethod, setLoginMethod] = useState('email'); // 'email' or 'mobile'
    const [loginInput, setLoginInput] = useState('');
    const [password, setPassword] = useState('');
    const [captcha, setCaptcha] = useState('');
    const [captchaInput, setCaptchaInput] = useState('');
    const [captchaError, setCaptchaError] = useState('');
    const [soundOn, setSoundOn] = useState(false);

    const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
    const [forgotMethod, setForgotMethod] = useState('email');
    const [forgotInput, setForgotInput] = useState('');
    const [retrievedPassword, setRetrievedPassword] = useState(null);
    const [forgotError, setForgotError] = useState('');

    const navigate = useNavigate(); // Add this inside the component

    // Generate random captcha string (capital letters, no repeats)
    const generateCaptcha = () => {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let result = '';
        while (result.length < 6) {
            const char = letters[Math.floor(Math.random() * letters.length)];
            if (!result.includes(char)) {
                result += char;
            }
        }
        return result;
    };

    useEffect(() => {
        setCaptcha(generateCaptcha());
    }, []);

    const speakCaptcha = () => {
        if (!soundOn) {
            setSoundOn(true);
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(captcha.split('').join(' '));
                speechSynthesis.speak(utterance);
                utterance.onend = () => setSoundOn(false);
            } else {
                alert('Speech synthesis not supported in your browser');
                setSoundOn(false);
            }
        } else {
            speechSynthesis.cancel();
            setSoundOn(false);
        }
    };

    // const handleLogin = (e) => {
    //     e.preventDefault();

    //     if (captchaInput.toUpperCase() !== captcha) {
    //         setCaptchaError('Captcha does not match');
    //         setCaptcha(generateCaptcha());
    //         setCaptchaInput('');
    //         return;
    //     }

    //     if (!loginInput) {
    //         setCaptchaError(`Please enter your ${loginMethod}`);
    //         return;
    //     }

    //     setCaptchaError('');
    //     // Add your login logic here (API call, validation, etc.)
    //     console.log(`${loginMethod}:`, loginInput);
    //     console.log('Password:', password);
    //     console.log('Captcha:', captchaInput);

    //     setCaptcha(generateCaptcha());
    //     setCaptchaInput('');
    // };

    // Handle forgot password submission


    const handleLogin = (e) => {
        e.preventDefault();

        if (captchaInput.toUpperCase() !== captcha) {
            setCaptchaError('Captcha does not match');
            setCaptcha(generateCaptcha());
            setCaptchaInput('');
            return;
        }

        if (!loginInput) {
            setCaptchaError(`Please enter your ${loginMethod}`);
            return;
        }

        if (!password) {
            setCaptchaError('Please enter your password');
            return;
        }

        // Static credentials check
        if (
            (loginMethod === 'email' && loginInput !== 'apcfss123@gmail.com') ||
            (loginMethod === 'mobile' && loginInput !== '8465071822') ||
            password !== 'apcfss@123'
        ) {
            setCaptchaError('Invalid login credentials');
            setCaptcha(generateCaptcha());
            setCaptchaInput('');
            return;
        }

        setCaptchaError('');
        // Successful login
        console.log('Login successful:', { loginMethod, loginInput, password });

        setCaptcha(generateCaptcha());
        setCaptchaInput('');
        setLoginInput('');
        setPassword('');
        // 🚀 Navigate to home page
        navigate('/home');
    };

    const handleForgotSubmit = (e) => {
        e.preventDefault();

        if (!forgotInput) {
            setForgotError(`Please enter your ${forgotMethod}`);
            return;
        }

        setForgotError('');
        // Dummy logic to "retrieve" password
        setRetrievedPassword('your_password123'); // dummy password
    };

    return (
        <div className="container">
            <h1>Login Page</h1>

            {!forgotPasswordMode ? (
                <>
                    <form onSubmit={handleLogin} className="form">
                        {/* Selector for email or mobile */}
                        <label>
                            Login with:
                            <select
                                value={loginMethod}
                                onChange={(e) => {
                                    setLoginMethod(e.target.value);
                                    setLoginInput('');
                                }}
                                style={{ marginLeft: '10px' }}
                            >
                                <option value="email">Email</option>
                                <option value="mobile">Mobile Number</option>
                            </select>
                        </label>

                        <input
                            type={loginMethod === 'email' ? 'email' : 'tel'}
                            placeholder={loginMethod === 'email' ? 'Enter Email' : 'Enter Mobile Number'}
                            value={loginInput}
                            onChange={(e) => setLoginInput(e.target.value)}
                            required
                            style={{ marginTop: '10px' }}
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{ marginTop: '10px' }}
                        />

                        {/* CAPTCHA Section */}
                        <div
                            className="captcha-container"
                            style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}
                        >
                            <div
                                className="captcha-box"
                                style={{
                                    fontSize: '20px',
                                    fontWeight: 'bold',
                                    letterSpacing: '8px',
                                    padding: '10px 20px',
                                    backgroundColor: '#e0e0e0',
                                    userSelect: 'none',
                                }}
                            >
                                {captcha}
                            </div>
                            <button
                                type="button"
                                onClick={speakCaptcha}
                                aria-label={soundOn ? 'Stop captcha audio' : 'Play captcha audio'}
                                style={{
                                    marginLeft: '10px',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '24px',
                                    color: '#333',
                                }}
                            >
                                {soundOn ? '🔊' : '🔇'}
                            </button>
                            {/* Refresh captcha button */}
                            <button
                                type="button"
                                onClick={() => {
                                    setCaptcha(generateCaptcha());
                                    setCaptchaInput('');
                                    setCaptchaError('');
                                }}
                                aria-label="Refresh captcha"
                                style={{
                                    marginLeft: '10px',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '24px',
                                    color: '#333',
                                }}
                                title="Refresh Captcha"
                            >
                                🔄
                            </button>
                        </div>

                        <input
                            type="text"
                            placeholder="Enter CAPTCHA"
                            value={captchaInput}
                            // onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
                            onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
                            required
                            maxLength={6}
                            style={{ textTransform: 'uppercase' }}
                        />
                        {captchaError && <p style={{ color: 'red' }}>{captchaError}</p>}

                        <button type="submit" className="button" style={{ marginTop: '10px' }}>
                            Login
                        </button>
                    </form>

                    <p
                        style={{ marginTop: '15px', cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}
                        onClick={() => {
                            setForgotPasswordMode(true);
                            setRetrievedPassword(null);
                            setForgotInput('');
                            setForgotError('');
                            setForgotMethod('email');
                        }}
                    >
                        Forgot Password?
                    </p>
                </>
            ) : (
                // Forgot Password Form
                <div className="forgot-password">
                    <h2>Forgot Password</h2>
                    <form onSubmit={handleForgotSubmit} className="form">
                        <label>
                            Select Method:
                            <select
                                value={forgotMethod}
                                onChange={(e) => {
                                    setForgotMethod(e.target.value);
                                    setForgotInput('');
                                    setRetrievedPassword(null);
                                }}
                                style={{ marginLeft: '10px' }}
                            >
                                <option value="email">Email</option>
                                <option value="mobile">Mobile Number</option>
                            </select>
                        </label>

                        <input
                            type={forgotMethod === 'email' ? 'email' : 'tel'}
                            placeholder={forgotMethod === 'email' ? 'Enter Email' : 'Enter Mobile Number'}
                            value={forgotInput}
                            onChange={(e) => setForgotInput(e.target.value)}
                            required
                            style={{ marginTop: '10px' }}
                        />

                        {forgotError && <p style={{ color: 'red' }}>{forgotError}</p>}

                        <button type="submit" className="button" style={{ marginTop: '10px' }}>
                            Retrieve Password
                        </button>
                    </form>

                    {retrievedPassword && (
                        <p style={{ marginTop: '20px', fontWeight: 'bold', color: 'green' }}>
                            Your password is: <span>{retrievedPassword}</span>
                        </p>
                    )}

                    <p
                        style={{ marginTop: '15px', cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}
                        onClick={() => {
                            setForgotPasswordMode(false);
                            setRetrievedPassword(null);
                        }}
                    >
                        Back to Login
                    </p>
                </div>
            )}
        </div>
    );
}

export default LoginForm;
