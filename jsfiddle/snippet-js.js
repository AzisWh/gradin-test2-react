const { useState, useEffect, useRef } = React;

const DEMO_EMAIL = 'test@gmail.com';
const DEMO_PASSWORD = 'test@gmail.com';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loggedInUser, setLoggedInUser] = useState('');
  const emailInputRef = useRef(null);
  const loginTriggerRef = useRef(null);

  const openModal = () => {
    setEmail('');
    setPassword('');
    setErrorMessage('');
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    loginTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;

    emailInputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      setErrorMessage('Email atau password salah. Gunakan test@gmail.com.');
      return;
    }

    setErrorMessage('');
    setLoggedInUser(DEMO_EMAIL);
    closeModal();
  };

  return (
    <>
      <nav>
        <div className="container">
          {loggedInUser && (
            <span className="nav-status" role="status" aria-live="polite">
              Login berhasil: {loggedInUser}
            </span>
          )}
          <button
            ref={loginTriggerRef}
            type="button"
            className="nav-login-btn"
            onClick={openModal}
          >
            Login
          </button>
        </div>
      </nav>

      <div
        className={`modal ${isOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        aria-hidden={!isOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeModal();
          }
        }}
      >
        <div className="modal-box">
          <button
            type="button"
            className="modal-close"
            aria-label="Tutup modal"
            onClick={closeModal}
          >
            &times;
          </button>

          <h2 id="modalTitle" className="modal-title">Login</h2>

          {errorMessage && (
            <p className="form-error" role="alert">
              {errorMessage}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-control">
              <label htmlFor="email">Email</label>
              <input
                ref={emailInputRef}
                type="email"
                id="email"
                name="email"
                placeholder="test@gmail.com"
                className="form-input"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-control">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="test@gmail.com"
                className="form-input"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="modal-actions">
              <button type="button" className="btn" onClick={closeModal}>
                Batal
              </button>
              <button type="submit" className="btn btn-primary">
                Masuk
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
