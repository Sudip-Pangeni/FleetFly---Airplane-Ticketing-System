import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';

const Login = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleAuth = (userData, isAdmin, switchMode) => {
    if (switchMode !== undefined) {
      setIsLogin(!isLogin);
    } else {
      onLogin(userData, isAdmin);
      navigate('/');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto">
        <AuthForm onLogin={handleAuth} isLogin={isLogin} />
      </div>
    </div>
  );
};

export default Login;