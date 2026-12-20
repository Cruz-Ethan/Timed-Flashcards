import { flashcards, updateFlashcard } from "./flashcards.js"

const noCardsSection = document.getElementById('noCards')
const flashcardsSection = document.getElementById('flashcards')

if(flashcards.length === 0) {
    noCardsSection.classList.remove('hidden')
}
else {
    flashcardsSection.classList.remove('hidden')
}

const firstCardButton = document.getElementById('firstCard')
firstCardButton.addEventListener('click', () => {
    window.location.href = 'add-card.html'
})

function getRandomFlashcard() {
    const errorRates = flashcards.map(flashcard => {
        return {
            id: flashcard.id,
            errorRate: (flashcard.miss / flashcard.total) + (flashcard.history.reduce((total, error) => total + error, 0) / 5)
        }
    })

    errorRates[0].cumulative = errorRates[0].errorRate
    for(let i = 1; i < errorRates.length; i++) {
        errorRates[i].cumulative = errorRates[i - 1].cumulative + errorRates[i].errorRate
    }
    const sum = errorRates[errorRates.length - 1].cumulative

    const random = Math.random() * sum
    const id = errorRates.find(item => item.cumulative >= random).id
    const flashcard = flashcards.find(item => item.id === id)
    return flashcard
}

const front = document.getElementById('front')
const back = document.getElementById('back')
const answer = document.getElementById('answer')
const nextCardButton = document.getElementById('nextCard')
let start;
let flashcard = setRandomFlashcard()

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
        answer.disabled = true
        back.classList.remove('hidden')
        nextCardButton.classList.remove('hidden')

        const seconds = (Date.now() - start) / 1000
        updateFlashcard(flashcard.id, answer.value === flashcard.back ? Math.max(0, 1 - 5 / seconds) : 1)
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