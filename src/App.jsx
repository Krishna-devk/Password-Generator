import React, { useState, useCallback, useEffect, useReducer, useRef } from "react";

const App = () => {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numberAllowed) str += "0123456789";
    if (characterAllowed) str += "@#$%^&*(){}[]~`!";

    for (let i = 0; i < length; i++) {
      let charIdx = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(charIdx);
    }
    setPassword(pass);
  }, [length, numberAllowed, characterAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, characterAllowed, passwordGenerator])
  

  return (
    <>
      <div className="max-w-md mx-auto shadow-md rounded-lg px-4 bg-slate-600 my-10 text-orange-500">
        <h1 className="text-white text-center text-2xl my-3">
          Password Generator
        </h1>
        <div className="flex rounded-lg overflow-hidden mb-4 py-2">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-white rounded-xl"
            placeholder="password"
            readOnly
            ref={passwordRef}
          />
          <button 
          onClick={copyPasswordToClipboard} 
          className="bg-blue-500 outline-none rounded-2xl ml-2 active:scale-95 text-white px-3 py-1 shrink-0">
            copy
          </button>
        </div>
        <div className="flex flex-wrap text-sm gap-x-2">
          <div className="flex items-center gap-x-1 mb-4">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => Number(setLength(e.target.value))}
            />
            <label>Length : {length}</label>
          </div>
          <div className="flex items-center gap-x-1 mb-4 ml-4">
            <input
              type="checkbox"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={() => setNumberAllowed(p=> !p)}
            />
            <label>Number</label>

            <input
              type="checkbox"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={() => setCharacterAllowed(p=> !p)}
            />
            <label>Character</label>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
