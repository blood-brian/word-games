import { wordList } from "./wordlist";


const getWords = (minLength: number) => wordList.filter(word => {
    return new Set(word).size >= minLength;
})

const getRandomWord: (list: string[]) => string = list => list[Math.floor(Math.random() * list.length)]

export const getStartingWord = () => getRandomWord(getWords(7))
