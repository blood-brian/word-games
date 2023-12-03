import { wordList } from "./wordlist";


const getWords = (length: number) => wordList.filter(word => {
    return new Set(word).size == length;
})

const getRandomWord: (list: string[]) => string = list => list[Math.floor(Math.random() * list.length)]

export const getStartingWord = () => getRandomWord(getWords(7))

export const getRandomLetter: (word: string) => string = word => {
    const uniqueLetters = Array.from(new Set(word))
    return uniqueLetters[Math.floor(Math.random() * uniqueLetters.length)]
}
