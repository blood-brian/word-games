import { getWords } from './words/filterWords'

function App() {
  const words = getWords(7)

  return (
    <div>
      {words.length}
      <ul>
        {words.map(word => <li key={word}>{word}</li>)}
      </ul>
    </div>
  )
}

export default App
