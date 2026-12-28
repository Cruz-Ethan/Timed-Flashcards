import { flashcards, updateFlashcard, deleteFlashcard } from "./flashcards.js"

const EPSILON = 0.1

const noCardsSection = document.getElementById('noCards')
const flashcardsSection = document.getElementById('flashcards')
const startSection = document.getElementById('startSection')

if(flashcards.length === 0) {
    noCardsSection.classList.remove('hidden')
}
else {
    startSection.classList.remove('hidden')
}

const firstCardButton = document.getElementById('firstCard')
firstCardButton.addEventListener('click', () => {
    window.location.href = 'add-card.html'
})

function getRandomFlashcard() {
    let random = Math.random()
    if(random < EPSILON) {
        const index = Math.floor(Math.random() * flashcards.length)
        return flashcards[index]
    }

    const errorRates = flashcards.map(flashcard => {
        return {
            id: flashcard.id,
            errorRate: flashcard.history.reduce((total, error) => total + error, 0)
        }
    })

    errorRates[0].cumulative = errorRates[0].errorRate
    for(let i = 1; i < errorRates.length; i++) {
        errorRates[i].cumulative = errorRates[i - 1].cumulative + errorRates[i].errorRate
    }
    const sum = errorRates.at(-1).cumulative

    if(sum === 0) {
        const index = Math.floor(Math.random() * flashcards.length)
        return flashcards[index]
    }

    random = Math.random() * sum
    const id = errorRates.find(item => item.cumulative >= random).id
    const flashcard = flashcards.find(item => item.id === id)
    return flashcard
}

const front = document.getElementById('front')
const back = document.getElementById('back')
const answer = document.getElementById('answer')
const nextCardButton = document.getElementById('nextCard')
const updateButton = document.getElementById('updateCard')
const deleteButton = document.getElementById('deleteCard')
let start
let flashcard

const startButton = document.getElementById('startButton')
startButton.addEventListener('click', () => {
    flashcard = setRandomFlashcard()
    startSection.classList.add('hidden')
    flashcardsSection.classList.remove('hidden')
    answer.focus()
})

function setRandomFlashcard() {
    const flashcard = getRandomFlashcard()
    front.innerHTML = flashcard.front
    back.innerHTML = flashcard.back
    start = Date.now()
    return flashcard
}

answer.addEventListener('keypress', event => {
    event.preventDefault()
    if(event.key === 'Enter') {
        const seconds = (Date.now() - start) / 1000
        updateFlashcard(flashcard.id, answer.value === flashcard.back ? Math.max(0, 1 - 5 / seconds) : 1)

        if(answer.value === flashcard.back) {
            answer.value = ''
            flashcard = setRandomFlashcard()
        }
        else {
            answer.disabled = true
            back.classList.remove('hidden')
            nextCardButton.classList.remove('hidden')
        }
    }
    else {
        answer.value += event.key
    }
})

nextCardButton.addEventListener('click', event => {
    event.preventDefault()
    answer.disabled = false
    answer.value = ''
    back.classList.add('hidden')
    nextCardButton.classList.add('hidden')
    flashcard = setRandomFlashcard()
    answer.focus()
})

updateButton.addEventListener('click', event => {
    event.preventDefault()
    window.location.href = `./update-card.html?id=${flashcard.id}`
})

deleteButton.addEventListener('click', event => {
    event.preventDefault()
    deleteFlashcard(flashcard.id)
    if(flashcards.length === 0) {
        flashcardsSection.classList.add('hidden')
        noCardsSection.classList.remove('hidden')
    }
    else {
        answer.disabled = false
        answer.value = ''
        back.classList.add('hidden')
        nextCardButton.classList.add('hidden')
        flashcard = setRandomFlashcard()
        answer.focus()
    }
})