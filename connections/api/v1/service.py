from nltk.corpus import wordnet as wn


def synonyms(word: str):
    return wn.synonyms(word)
