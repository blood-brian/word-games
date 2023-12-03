import { getRandomLetter, getStartingWord } from './words/filterWords'

function App() {
  const startingWord = getStartingWord()
  const randomLetter = getRandomLetter(startingWord)

  return (
    <div>
      {randomLetter}<br />
      {startingWord}
    </div>
  )
}

export default App
