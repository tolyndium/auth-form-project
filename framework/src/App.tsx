import { AuthForm } from './components/AuthForm';
import './style.css';

export default function App() {
  return (
    <>
      <header className="header"><h1>AuthSystem</h1></header>
      <main className="main"><AuthForm /></main>
      <footer className="footer"><p>© 2026 AuthSystem</p></footer>
    </>
  );
}
