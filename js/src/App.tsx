import { getStartingWord } from './words/filterWords'

function App() {
  const startingWord = getStartingWord()
  return (
    <div>
      {startingWord}
    </div>
  )
}

export default App
