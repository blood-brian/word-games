import { useState, useMemo } from 'react'
import { getRandomLetter, getStartingWord, getUniqueLetters, randomizeWord } from './words/filterWords'
import { wordList } from './words/wordlist'

const LetterButton: React.FC<{ letter: string, isBold?: boolean, onClick: (letter: string) => void }> = ({ letter, isBold, onClick }) => {
  const handleAddLetter = () => onClick(letter)
  return <button style={{ cursor: 'pointer', width: '30px', height: '30px' }} onClick={handleAddLetter} >
    {isBold ? <b>{letter.toUpperCase()}</b> : letter.toUpperCase()}
  </button>
}

const ClearButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button onClick={onClick}>
    Clear
  </button>)

const ShuffleButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button onClick={onClick}>
    Shuffle
  </button>)

const SubmitButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button onClick={onClick}>
    Submit
  </button>)


function App() {
  const wordSet = useMemo(() => new Set(wordList), [])
  const [foundWords, setFoundWords] = useState([] as Array<string>)

  const startingWord = useMemo(() => getStartingWord(), [])
  console.log(startingWord)
  const getRandomizedLetters = () => randomizeWord(getUniqueLetters(startingWord))
  const [startingLetters, setStartingLetters] = useState(getRandomizedLetters())
  const shuffleLetters = () => setStartingLetters(getRandomizedLetters())
  const boldLetter = useMemo(() => getRandomLetter(startingWord), [])

  const [guess, setGuess] = useState('')
  const addLetter = (letter: string) => setGuess(guess + letter)
  const clearGuess = () => setGuess('')

  const submitWord = () => {
    if (wordSet.has(guess) && !foundWords.includes(guess)) {
      setFoundWords([...foundWords, guess])
    }
    setGuess('')
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100vw', height: '100vh' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center', height: '100px' }}>
        <div>{guess.toUpperCase()}</div>
        <div style={{ display: 'flex', justifyContent: 'space-around', width: '300px' }}>
          {startingLetters.split('').map(letter => <LetterButton letter={letter} key={letter} isBold={boldLetter == letter} onClick={addLetter} />)}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-evenly', width: '100%' }} >
          <ClearButton onClick={clearGuess} />
          <ShuffleButton onClick={shuffleLetters} />
          <SubmitButton onClick={submitWord} />
        </div>
      </div>
      <div>
        <ul>
          {foundWords.map(word => <li key={word}>{word}</li>)}
        </ul>
      </div>
    </div>
  )
}

export default App
