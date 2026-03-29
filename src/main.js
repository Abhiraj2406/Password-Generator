import React, { useState,useEffect,useCallback } from 'react';
import ReactDOM from 'react-dom/client';
import "./style.css";
import '@fortawesome/fontawesome-free/css/all.min.css';



function PasswordGenerator() {
    const [password, setPassword] = useState("");
    const [length,setLength] = useState(5);
    const [changedNumbers,setNumbers] = useState(false);
    const [charChanged,setcharChanged]= useState(false);
    
    const generatePassword = useCallback(() => {
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        if(changedNumbers) {
            str +="01234567989";
        }
        if(charChanged) {
            str+="!@#$%^&*()_+?/><";
        }
        let pass = "";
        for(let i=0; i<length; i++) {
             pass = pass + str[Math.floor(Math.random()*str.length)];
        }
        setPassword(pass);
    },[length,changedNumbers,charChanged]);


    useEffect(() =>{
        generatePassword();
    },[generatePassword])
     
    function copyToClipboard() {
        navigator.clipboard.writeText(password)
    }
        return(
  <>
    <h1>Password Generator</h1>

    <div className="container">
          
      <div className="input-box">
        <input type="text" value={password} readOnly/>
        <i className="fa-solid fa-copy" onClick={copyToClipboard}></i>
      </div>
      

      <label>Length: {length}</label>
      <input
        type="range"
        min="5"
        max="30"
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
      />

      <div className="checkbox-group">
        <label>Include Numbers</label>
        <input
          type="checkbox"
          checked={changedNumbers}
          onChange={() => setNumbers(!changedNumbers)}
        />
      </div>

      <div className="checkbox-group">
        <label>Special Characters</label>
        <input
          type="checkbox"
          checked={charChanged}
          onChange={() => setcharChanged(!charChanged)}
        />
      </div>

    </div>
  </>
)
    
}
ReactDOM.createRoot(document.getElementById("root")).render(<PasswordGenerator/>);