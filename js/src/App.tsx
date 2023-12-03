import { getRandomLetter, getStartingWord, getUniqueLetters, randomizeWord } from './words/filterWords'

const LetterButton: React.FC<{ letter: string, isBold?: boolean }> = ({ letter, isBold }) => {
  return <button style={{ cursor: 'pointer', width: '30px', height: '30px' }}>
    {isBold ? <b>{letter}</b> : letter}
  </button>
}

function App() {
  const startingWord = getStartingWord()
  console.log(startingWord)
  const boldLetter = getRandomLetter(startingWord)
  const uniqueLetters = getUniqueLetters(startingWord)
  const randomizedLetters = randomizeWord(uniqueLetters)

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100vw', height: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', width: '300px' }}>
        {randomizedLetters.split('').map(letter => <LetterButton letter={letter.toUpperCase()} key={letter} isBold={boldLetter == letter} />)}
      </div>
    </div>
  )
}

export default App
