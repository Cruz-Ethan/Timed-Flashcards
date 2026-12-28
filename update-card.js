import { flashcards, editFlashcard } from "./flashcards.js"

const form = document.getElementById('form')
const front = document.getElementById('front')
const back = document.getElementById('back')
const errorMessage = document.getElementById('errorMessage')

const params = new URLSearchParams(window.location.search)

const id = Number(params.get('id'))
if(!id) {
    window.location.href = './index.html'
}

const flashcard = flashcards.find(item => item.id === id)
if(!flashcard) {
    window.location.href = './index.html'
}

front.value = flashcard.front
back.value = flashcard.back

form.addEventListener('submit', event => {
    event.preventDefault()
    try {
        editFlashcard(id, front.value, back.value)
        window.location.href = './index.html'
    }
    catch(error) {
        errorMessage.innerHTML = error.message
        errorMessage.classList.remove('hidden')
    }
})