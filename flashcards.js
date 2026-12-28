function loadFlashcards() {
    return JSON.parse(localStorage.getItem('flashcards') ?? '[]')
}

export const flashcards = loadFlashcards()

export function addFlashcard(front, back) {
    if(!front || !back) {
        throw Error("front or back is missing")
    }

    if(flashcards.find(flashcard => flashcard.front === front)) {
        throw Error("flashcard with same front")
    }

    const id = flashcards.length === 0 ? 1 : flashcards.at(-1).id + 1
    const flashcard = {
        id,
        front,
        back,
        history: [1, 1, 1, 1, 1]
    }
    flashcards.push(flashcard)
    localStorage.setItem('flashcards', JSON.stringify(flashcards))
}

export function updateFlashcard(id, miss) {
    const flashcard = flashcards.find(item => item.id === id)
    flashcard.history.shift()
    flashcard.history.push(miss)
    localStorage.setItem('flashcards', JSON.stringify(flashcards))
}

export function editFlashcard(id, front, back) {
    if(!front || !back) {
        throw Error("front or back is missing")
    }

    let flashcard = flashcards.find(flashcard => flashcard.front === front)
    if(flashcard && flashcard.id !== id) {
        throw Error("flashcard with same front")
    }

    flashcard = flashcards.find(item => item.id === id)
    flashcard.front = front
    flashcard.back = back
    localStorage.setItem('flashcards', JSON.stringify(flashcards))
}

export function deleteFlashcard(id) {
    const index = flashcards.findIndex(item => item.id === id)
    if(index !== -1) {
        flashcards.splice(index, 1)
        localStorage.setItem('flashcards', JSON.stringify(flashcards))
    }
}