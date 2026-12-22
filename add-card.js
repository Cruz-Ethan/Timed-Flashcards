import { addFlashcard, flashcards } from "./flashcards.js"

const form = document.getElementById('form')
const front = document.getElementById('front')
const back = document.getElementById('back')
const errorMessage = document.getElementById('errorMessage')

form.addEventListener('submit', event => {
    event.preventDefault()
    try {
        addFlashcard(front.value, back.value)
        front.value = ''
        back.value = ''
        errorMessage.classList.add('hidden')
        front.focus()
    }
    catch(error) {
        errorMessage.innerHTML = error.message
        errorMessage.classList.remove('hidden')
    }
})