import { wordList } from "./wordlist";


export const getWords = (minLength: number) => {
    return wordList.filter(word => word.length >= minLength)
}