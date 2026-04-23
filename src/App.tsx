import { useState } from 'react'

const API_BASE = 'http://localhost:5000'

function App() {
  const [serverTime, setServerTime] = useState<string>('')
  const [timeError, setTimeError] = useState<string>('')
  
  const [numA, setNumA] = useState<number | ''>('')
  const [numB, setNumB] = useState<number | ''>('')
  const [sumResult, setSumResult] = useState<number | null>(null)
  const [sumError, setSumError] = useState<string>('')

  const fetchServerTime = async () => {
    try {
      setTimeError('')
      const response = await fetch(`${API_BASE}/api/data`)
      if (!response.ok) throw new Error('Erro na rede')
      const data = await response.json()
      const formattedDate = new Date(data.data).toLocaleString('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'medium'
      })
      setServerTime(formattedDate)
    } catch (err) {
      setTimeError('Falha ao obter hora do servidor.')
    }
  }

  const calculateSum = async () => {
    if (numA === '' || numB === '') return
    try {
      setSumError('')
      const response = await fetch(`${API_BASE}/api/sum`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ a: Number(numA), b: Number(numB) })
      })
      if (!response.ok) throw new Error('Erro na rede')
      const data = await response.json()
      setSumResult(data.result)
    } catch (err) {
      setSumError('Falha ao calcular a soma.')
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 space-y-6">
      <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Hora do Servidor</h2>
        <button 
          onClick={fetchServerTime}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
        >
          Obter Hora do Servidor
        </button>
        {timeError && <p className="mt-4 text-red-500 text-sm">{timeError}</p>}
        {serverTime && <p className="mt-4 text-gray-700 font-medium text-center">{serverTime}</p>}
      </div>

      <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Calculadora de Soma</h2>
        <div className="flex space-x-4 mb-4">
          <input 
            type="number" 
            value={numA} 
            onChange={(e) => setNumA(e.target.value ? Number(e.target.value) : '')} 
            placeholder="Valor A"
            className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input 
            type="number" 
            value={numB} 
            onChange={(e) => setNumB(e.target.value ? Number(e.target.value) : '')} 
            placeholder="Valor B"
            className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button 
          onClick={calculateSum}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
        >
          Somar
        </button>
        {sumError && <p className="mt-4 text-red-500 text-sm">{sumError}</p>}
        {sumResult !== null && <p className="mt-4 text-gray-700 font-medium text-center text-lg">Resultado: {sumResult}</p>}
      </div>
    </div>
  )
}

export default App
