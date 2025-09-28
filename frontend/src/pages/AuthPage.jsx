const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    return isLogin ? 
      <Login switchToSignup={() => setIsLogin(false)} /> : 
      <Signup switchToLogin={() => setIsLogin(true)} />;
  };