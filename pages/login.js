import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import { LogIn, User, Lock, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await signIn('credentials', {
      redirect: false,
      username,
      password,
    });

    if (res?.error) {
      setError('Tài khoản hoặc mật khẩu không chính xác.');
      setLoading(false);
    } else {
      router.push('/');
    }
  };

  return (
    <div className="login-root">
      <Head>
        <title>Đăng nhập | EduPortal Premium</title>
      </Head>

      {/* Decorative Background Elements */}
      <div className="bg-blur-1"></div>
      <div className="bg-blur-2"></div>
      
      <main className="login-main">
        <motion.div 
          className="login-card glass-card"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="brand-section">
            <motion.div 
              className="logo-icon"
              initial={{ rotate: -20, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              🎓
            </motion.div>
            <h1>EduPortal</h1>
            <p>Hệ thống quản lý đào tạo thông minh</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  className="alert error"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="input-group">
              <label>Tên đăng nhập</label>
              <div className="input-wrapper">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  placeholder="advisor hoặc student"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Mật khẩu</label>
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  placeholder="Nhập 123456"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="submit-btn pulse">
              {loading ? (
                <span className="loader"></span>
              ) : (
                <>
                  <LogIn size={20} />
                  <span>Đăng nhập hệ thống</span>
                </>
              )}
            </button>
          </form>

          <div className="login-footer">
            <div className="demo-accounts">
              <p className="footer-title">Tài khoản demo:</p>
              <div className="account-chips">
                <div className="chip" onClick={() => {setUsername('advisor'); setPassword('123456')}}>
                  <CheckCircle2 size={14} />
                  <span>Advisor</span>
                </div>
                <div className="chip" onClick={() => {setUsername('student'); setPassword('123456')}}>
                  <CheckCircle2 size={14} />
                  <span>Student</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

    </div>
  );
}
