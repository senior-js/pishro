import { useState } from "react";
import ChartD3 from "./components/ChartD3";
import chartData from "./data/data.json";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <div className="chartWrapper">
        {chartData.map((chart, idx) => (
          <ChartD3 key={idx} title={chart.title} data={chart.data} />
        ))}
      </div>
    </>
  )
}

export default App
