import { useState, useRef } from "react"

function App1() {
  const [input, setInput] = useState("")
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  const intervalRef = useRef(null)

  // START TIMER
  const startTimer = () => {
    // prevent multiple intervals
    if (isRunning) return

    // if timer is 0, take value from input
    if (time === 0) {
      setTime(Number(input))
    }

    setIsRunning(true)

    intervalRef.current = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          setIsRunning(false)
          return 0
        }

        return prev - 1
      })
    }, 1000)
  }

  // STOP TIMER
  const stopTimer = () => {
    clearInterval(intervalRef.current)
    setIsRunning(false)
  }

  // RESET TIMER
  const resetTimer = () => {
    clearInterval(intervalRef.current)

    setTime(0)
    setInput("")
    setIsRunning(false)
  }

  // FORMAT TIME
  const minutes = Math.floor(time / 60)
  const seconds = time % 60

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial",
      }}
    >
      <h1>Custom Timer</h1>

      <input
        type="number"
        placeholder="Enter seconds"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "18px",
        }}
      />

      <h2 style={{ color: "black"}}>
        {String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </h2>

      <button onClick={startTimer} style={{ margin: "10px" }}>
        Start
      </button>

      <button onClick={stopTimer} style={{ margin: "10px" }}>
        Stop
      </button>

      <button onClick={resetTimer} style={{ margin: "10px" }}>
        Reset
      </button>
    </div>
  )
}



export default App1
