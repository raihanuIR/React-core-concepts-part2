import Counter from './counter';
import Batsman from './Batsman';

import './App.css'


function App() {
  function handleClick() {
    alert('Button clicked!')
  }

  const handleClick2 = () => {
    alert('Button 2 clicked!')
  }

  const handleClick3 = (num) => {
    const newNum = num + 5;
    alert(`Button 3 clicked! New value: ${newNum}`)
  }



  return (
    <div className="container">
      <h1>Vite + React</h1>

      <Counter />
      <Batsman />

      <button className="custom-button" onClick={handleClick}>
        Click me
      </button>
      <button className="custom-button" onClick={handleClick2}>
        Click me 2
      </button>
      <button className="custom-button" onClick={() => handleClick3(10)}>
        Click me 3
      </button>
    </div>
  )
}

export default App