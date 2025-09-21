import { useState } from "react";
import './App.css';
import LoginPage from './LoginPage';
import StudentListPage from './StudentListPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Callback from LoginPage
  const handleLogin = (username, password) => {
    if (username === "Surendra" && password === "9502701829") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="App">
      {isLoggedIn ? <StudentListPage /> : <LoginPage onLogin={handleLogin} />}
    </div>
  );
}

export default App;
