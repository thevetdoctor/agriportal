import { useState } from 'react';
import './App.css';
import Dashboard from './components/pages/Dashboard';
import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './components/pages/LoginPage';
import FlockRequests from './components/pages/FlockRequests';
import Questions from './components/pages/Questions';
import Flocks from './components/pages/Flocks';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem('auth') !== null,
  );
  console.log(isLoggedIn);
  return (
    <Routes>
      <Route
        path="/"
        element={isLoggedIn ? <Navigate to="/dashboard" /> : <LoginPage />}
      />
      <Route
        path="/dashboard"
        element={
          <Dashboard isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        }
      ></Route>
      <Route
        path="/ask"
        element={
          <FlockRequests
            isLoggedIn={isLoggedIn}
            setIsLoggedIn={setIsLoggedIn}
          />
        }
      />
      <Route
        path="/questions"
        element={
          <Questions isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        }
      />
      <Route
        path="/flocks"
        element={
          <Flocks isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        }
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
