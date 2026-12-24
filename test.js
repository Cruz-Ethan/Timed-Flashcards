import { flashcards } from "./flashcards.js"

const noCardsSection = document.getElementById('noCards')
const flashcardsSection = document.getElementById('flashcards')
const startSection = document.getElementById('startSection')
const resultsSection = document.getElementById('resultsSection')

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
    const random = Math.trunc(Math.random() * flashcards.length)
    const flashcard = flashcards[random]
    return flashcard
}

function formatTime(seconds) {
    if(seconds < 60) {
        return seconds
    }

    seconds = Math.round(seconds)
    const minutes = Math.floor(seconds / 60)

    if(minutes < 60) {
        return `${minutes}:${String(seconds % 60).padStart(2, '0')}`
    }

    const hours = Math.floor(minutes / 60)

    return `${hours}:${String(minutes % 60).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}

const front = document.getElementById('front')
const answer = document.getElementById('answer')
const time = document.getElementById('time')
const wrongAnswer = document.getElementById('wrongAnswer')
const roundHTML = document.getElementById('round')

let round = 0
let start
let flashcard

function setRandomFlashcard() {
    const flashcard = getRandomFlashcard()
    front.innerHTML = flashcard.front
    return flashcard
}

function setRound() {
    round += 1
    roundHTML.innerHTML = `<span class='text-blue-500 font-semibold'>${round}</span> / 20`
}

const startButton = document.getElementById('startButton')
startButton.addEventListener('click', () => {
    flashcard = setRandomFlashcard()
    startSection.classList.add('hidden')
    flashcardsSection.classList.remove('hidden')
    answer.focus()
    setRound()
    start = Date.now()
})

answer.addEventListener('keypress', event => {
    event.preventDefault()
    if(event.key != 'Enter') {
        answer.value += event.key
        return
    }
    
    if(answer.value !== flashcard.back) {
        wrongAnswer.classList.remove('hidden')
        return
    }

    if(round === 20) {
        const ms = Date.now() - start
        const seconds = Math.round(ms / 100) / 10
        const formattedTime = formatTime(seconds)
        time.innerHTML = `time: ${formattedTime}s`

        resultsSection.classList.remove('hidden')
        flashcardsSection.classList.add('hidden')
        return
    }

    setRound()
    wrongAnswer.classList.add('hidden')
    flashcard = setRandomFlashcard()
    answer.value = ''
    answer.focus()
})