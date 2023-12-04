import { useState, useMemo } from 'react'
import { getRandomLetter, getStartingWord, getUniqueLetters, randomizeWord } from './words/filterWords'

const LetterButton: React.FC<{ letter: string, isBold?: boolean, onClick: (letter: string) => void }> = ({ letter, isBold, onClick }) => {
  const handleAddLetter = () => onClick(letter)
  return <button style={{ cursor: 'pointer', width: '30px', height: '30px' }} onClick={handleAddLetter} >
    {isBold ? <b>{letter}</b> : letter}
  </button>
}

function App() {
  const startingWord = useMemo(() => getStartingWord(), [])
  console.log(startingWord)
  const startingLetters = useMemo(() => randomizeWord(getUniqueLetters(startingWord)), [])
  const boldLetter = useMemo(() => getRandomLetter(startingWord), [])

  const [word, setWord] = useState('')
  const addLetter = (letter: string) => setWord(word + letter)

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100vw', height: '100vh' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center', height: '100px' }}>
        <div>{word}</div>
        <div style={{ display: 'flex', justifyContent: 'space-around', width: '300px' }}>
          {startingLetters.split('').map(letter => <LetterButton letter={letter.toUpperCase()} key={letter} isBold={boldLetter == letter} onClick={addLetter} />)}
        </div>
      </div>
    </div>
  )
}

export default App
