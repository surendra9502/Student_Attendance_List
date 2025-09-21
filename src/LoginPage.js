import { useState } from 'react'
import './LoginPage.css'

function LoginPage({ onLogin }) {
    let [username, setUsername] = useState('')
    let [password, setPassword] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault(); // prevent page reload
        onLogin(username, password); // send to parent (App.js)
    }

    return (
        <div className="loginpage">
            <h2>Login Page</h2>
            <form onSubmit={handleSubmit}>
                <label>Username : </label>
                <input type="text" onChange={(e)=>setUsername(e.target.value)} /><br />
                <label>Password : </label>
                <input type="password" onChange={(e)=>setPassword(e.target.value)} /><br />
                <input type="submit" value="Login" />
            </form>
        </div>
    )
}

export default LoginPage;
