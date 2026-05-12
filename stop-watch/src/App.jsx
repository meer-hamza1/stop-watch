import { useState ,useRef} from 'react'

import './App.css'

function App() {
  const [timer, setTimer] = useState(0)
  const intervalRef = useRef(null)

  const startTimer=()=> {
    console.log("started")
  intervalRef.current = setInterval(() => {
      setTimer(timer => timer + 1)
    }, 1000)
  }

  const stopTimer = () => {
    console.log("stopped")
  clearInterval(intervalRef.current)
  //setIsRunning(false)
}

const resetTimer=()=>{
  clearInterval(intervalRef.current)
  setTimer(0)

}
const minutes = Math.floor(timer / 60)
const seconds = timer % 60

  return (
  <div className="container">
    <h1>⏱ StopWatch: {String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}</h1>
    

    <div className="btn-group">
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={resetTimer}>Reset</button>
    </div>
  </div>
)
}

export default App
