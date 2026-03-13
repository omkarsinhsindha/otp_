import { useState, useRef } from 'react'
import './App.css'

function App() {




  let inputRef = useRef([]);
  function handleKeyDown(e, index) {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      inputRef.current[index - 1].focus();
    }
  }
  function handleRef(e, index) {
    let value = e.target.value;
    if (!/^[0-9]?$/.test(value)) {
      e.target.value = "";

    }
    else if (!value) {
      e.target.value = "";
    }

    if (value !== "" && index < 3) {
      inputRef.current[index + 1].focus();
    }
  }
  

  return (
    <>
      <div className="container">
        <div className="otpFild">
          {[0, 1, 2, 3].map((value, index) => (
            <input
              key={index}
              inputMode='numeric'
              maxLength={1}
              type="text"
              onChange={(e) => handleRef(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              ref={(e) => (inputRef.current[index] = e)}
            />
          ))}
        </div>
        <p className='bottomText'>Enter your otp</p>
        <div className="btns">
          <button onClick={handleRef}>submit</button>
          <button>resend</button>
        </div>

      </div>
    </>
  )
}

export default App
