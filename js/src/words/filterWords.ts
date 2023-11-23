import { wordList } from "./wordlist";

const MIN_WORD_LENGTH = 4

export const filterWords = wordList.filter(word => word.length >= MIN_WORD_LENGTH)

console.log(filterWords)