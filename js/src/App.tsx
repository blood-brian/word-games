import { useState, useMemo } from 'react'
import { getRandomLetter, getStartingWord, getUniqueLetters, randomizeWord } from './words/filterWords'

const LetterButton: React.FC<{ letter: string, isBold?: boolean, onClick: (letter: string) => void }> = ({ letter, isBold, onClick }) => {
  const handleAddLetter = () => onClick(letter)
  return <button style={{ cursor: 'pointer', width: '30px', height: '30px' }} onClick={handleAddLetter} >
    {isBold ? <b>{letter}</b> : letter}
  </button>
}

const ClearButton: React.FC<{ onClick: () => void }> = ({ onClick }) => <button onClick={onClick}>
  Clear
</button>

function App() {
  const startingWord = useMemo(() => getStartingWord(), [])
  console.log(startingWord)
  const startingLetters = useMemo(() => randomizeWord(getUniqueLetters(startingWord)), [])
  const boldLetter = useMemo(() => getRandomLetter(startingWord), [])

  const [guess, setGuess] = useState('')
  const addLetter = (letter: string) => setGuess(guess + letter)
  const clearGuess = () => setGuess('')

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100vw', height: '100vh' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center', height: '100px' }}>
        <div>{guess}</div>
        <div style={{ display: 'flex', justifyContent: 'space-around', width: '300px' }}>
          {startingLetters.split('').map(letter => <LetterButton letter={letter.toUpperCase()} key={letter} isBold={boldLetter == letter} onClick={addLetter} />)}
        </div>
        <ClearButton onClick={clearGuess} />
      </div>
    </div>
  )
}

export default App
