import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import LoginForm from './Components/LoginForm';
import ChildRoutes from './Routes/ChildRoutes';

function App() {
  return (
    <div className="App">
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        hii helo
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
      <ChildRoutes />
    </div>
  );
}

export default App;
