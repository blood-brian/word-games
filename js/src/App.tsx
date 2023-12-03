import { getRandomLetter, getStartingWord, getUniqueLetters } from './words/filterWords'

function App() {
  const startingWord = getStartingWord()
  const randomLetter = getRandomLetter(startingWord)
  const uniqueLetters = getUniqueLetters(startingWord)

  return (
    <div>
      {randomLetter}<br />
      {uniqueLetters}<br />
      {startingWord}
    </div>
  )
}

export default App
