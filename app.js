// Data
const characters = [
    { type: 'animal', name: 'duck' },
    { type: 'animal', name: 'frog' },
    { type: 'animal', name: 'fish' },
    { type: 'animal', name: 'snake' },
    { type: 'animal', name: 'bird' },
    { type: 'animal', name: 'cat' },
    { type: 'animal', name: 'dog' },
    { type: 'animal', name: 'rabbit' },
    { type: 'mythical-human', name: 'vampire' },
    { type: 'mythical-human', name: 'witch' },
    { type: 'mythical-human', name: 'wizard' },
    { type: 'mythical-human', name: 'werewolf' },
    { type: 'mythical-human', name: 'mermaid' },
    { type: 'mythical-human', name: 'faerie' },
    { type: 'human', name: 'baby' },
    { type: 'human', name: 'child' },
    { type: 'human', name: 'teenager' },
    { type: 'human', name: 'adult' },
    { type: 'human', name: 'elder' },
    { type: 'mythical-creature', name: 'dragon' },
    { type: 'mythical-creature', name: 'phoenix' },
    { type: 'mythical-creature', name: 'unicorn' },
    { type: 'mythical-creature', name: 'centaur' },
    { type: 'mythical-creature', name: 'kraken' },
]
const actions = [
    'running',
    'crying',
    'jumping',
    'cooking',
    'singing',
    'dancing',
    'eating',
    'drinking',
    'sitting',
    'gardening',
]
const locations = [
    'barn',
    'house',
    'apartment',
    'forest',
    'cabin',
    'city',
    'cemetery',
    'flower field',
    'desert',
    'airplane',
    'farm',
]
const emotions = [
    'happy',
    'sad',
    'nostalgic',
    'angry',
    'calm',
    'scared',
    'frustrated',
    'surprised',
]

// Cached Elements
const button = document.querySelector('button')
const characterText = document.querySelector('.character')
const actionText = document.querySelector('.action')
const locationText = document.querySelector('.location')
const emotionText = document.querySelector('.emotion')
const inputs = document.querySelectorAll('input')

// Variables
let inputTypes = []

// Functions
// Main function
function generatePrompt() {
    const character = randomizeArray(characters)

    const action = randomizeArray(actions)
    const location = randomizeArray(locations)
    const emotion = randomizeArray(emotions)

    characterText.textContent = `Character: ${character.name} `
    actionText.textContent = `Action: ${action}`
    locationText.textContent = `Location: ${location}`
    emotionText.textContent = `Emotion: ${emotion}`

    characterText.classList.add('visible')
    actionText.classList.add('visible')
    locationText.classList.add('visible')
    emotionText.classList.add('visible')
}

// Helper function
function randomizeArray(array) {
    if (array[0].type) {
        const filteredArray = array.filter((arr) => {
            return inputTypes.includes(arr.type)
        })
        const arrayIdx = Math.floor(Math.random() * filteredArray.length)
        const item = filteredArray[arrayIdx]

        return item
    } else {
        const arrayIdx = Math.floor(Math.random() * array.length)
        const item = array[arrayIdx]

        return item
    }
}

function checkInput(e) {
    if (e.target.checked && !inputTypes.includes(e.target.id)) {
        inputTypes.push(e.target.id)
        button.disabled = false
    } else if (!e.target.checked && inputTypes.length === 1) {
        button.disabled = true
        inputTypes = []
    } else if (!e.target.checked) {
        const currentInput = (input) => input === e.target.id
        const currentIndex = inputTypes.findIndex(currentInput)
        inputTypes.splice(currentIndex, 1)
    }
}

// Event Listeners
button.addEventListener('click', generatePrompt)

inputs.forEach(function (input) {
    input.addEventListener('click', function (e) {
        checkInput(e)
    })
})
