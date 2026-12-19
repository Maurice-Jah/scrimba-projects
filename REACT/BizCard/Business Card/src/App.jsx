import './App.css';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';

function App() {
  return (
    <div className="card">
      <label className="theme-toggle">
        <input type="checkbox" />
        <span className="label-dark">Dark Mode</span>
        <span className="label-light">Light Mode</span>
      </label>
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

export default App;
