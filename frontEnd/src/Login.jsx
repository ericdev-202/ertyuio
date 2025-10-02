import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Validation from './LoginValidation';
import axios from 'axios';
import './css/login.css';
// import '@fortawesome/fontawesome-free/css/all.min.css';

import WaveImg from './img/wave.png';
import BgImg from './img/bg.svg';
import AvatarImg from './img/avatar.svg';

function Login() {
    const [values, setValues] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const formRef = useRef(null);

    const handleInput = (event) => {
        setValues(prev => ({ ...prev, [event.target.name]: event.target.value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const validationErrors = Validation(values);
        setErrors(validationErrors);

        if (validationErrors.email === "" && validationErrors.password === "") {
            axios.post('http://10.10.3.6:8800/login', values)
                .then(res => {
                    if (res.data.status === "Success") {
                        localStorage.setItem('user', JSON.stringify(res.data.user));
                        // Use backend-provided redirect path
                        if (res.data.redirect) {
                            navigate(res.data.redirect);
                        } else {
                            navigate("/client"); // fallback
                        }
                    } else {
                        alert(res.data.message || "Login failed");
                    }
                })
                .catch(err => console.log(err));
        }
    };

    useEffect(() => {
        const inputs = formRef.current.querySelectorAll(".input");
        
        const addcl = (e) => {
            const parent = e.target.parentNode.parentNode;
            parent.classList.add("focus");
        };

        const remcl = (e) => {
            const parent = e.target.parentNode.parentNode;
            if (e.target.value === "") {
                parent.classList.remove("focus");
            }
        };

        inputs.forEach(input => {
            input.addEventListener("focus", addcl);
            input.addEventListener("blur", remcl);
        });

        return () => {
            inputs.forEach(input => {
                input.removeEventListener("focus", addcl);
                input.removeEventListener("blur", remcl);
            });
        };
    }, []);

    return (
        <div className='body'>
            <link href="https://fonts.googleapis.com/css?family=Poppins:600&display=swap" rel="stylesheet" />
            <link href='https://unpkg.com/boxicons@2.0.9/css/boxicons.min.css' rel='stylesheet' />

            <img className="wave" src={WaveImg} alt="wave" />
            <div className="container">
                <div className="img">
                    <img src={BgImg} alt="background" />
                </div>
                <div className="login-content">
                    <form ref={formRef} onSubmit={handleSubmit}>
                        <img src={AvatarImg} alt="avatar" />
                        <h2 className="title">Welcome</h2>

                        <div className="input-div one">
                            <div className="i">
                                <i className="bx bxs-user"></i>
                            </div>
                            <div className="div">
                                <h5>Username</h5>
                                <input
                                    type="email"
                                    placeholder=""
                                    name="email"
                                    onChange={handleInput}
                                    className="input form-control rounded-0"
                                />
                                {errors.email && <span className="text-danger">{errors.email}</span>}
                            </div>
                        </div>

                        <div className="input-div pass">
                            <div className="i">
                                <i className="bx bxs-lock"></i>
                            </div>
                            <div className="div">
                                <h5>Password</h5>
                                <input
                                    type="password"
                                    placeholder=""
                                    name="password"
                                    onChange={handleInput}
                                    className="input form-control rounded-0"
                                />
                                {errors.password && <span className="text-danger">{errors.password}</span>}
                            </div>
                        </div>

                        <a href="#">Forgot Password?</a>
                        <input type="submit" className="btn" value="Login" />
                        <p className="social-text">Or Sign in with social platforms</p>

                        <div className="social-media">
                            <a href="#" className="social-icon"><i className="bx bxl-facebook"></i></a>
                            <a href="#" className="social-icon"><i className="bx bxl-twitter"></i></a>
                            <a href="#" className="social-icon"><i className="bx bxl-google"></i></a>
                            <a href="#" className="social-icon"><i className="bx bxl-linkedin"></i></a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;
