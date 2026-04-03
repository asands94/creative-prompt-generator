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
let inputType = []

// Functions
function generatePrompt() {
    const character = randomizeArray(characters)

    const action = randomizeArray(actions)
    const location = randomizeArray(locations)
    const emotion = randomizeArray(emotions)

    characterText.textContent = `Character: ${character.name} `
    actionText.textContent = `Action: ${action}`
    locationText.textContent = `Location: ${location}`
    emotionText.textContent = `Emotion: ${emotion}`
}

function randomizeArray(array) {
    inputs.forEach((input) => {
        if (input.checked) {
            inputType.push(input.id)
        }
    })

    if (array[0].type) {
        const filteredArray = array.filter((arr) => {
            return inputType.includes(arr.type)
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

// Event Listeners
button.addEventListener('click', generatePrompt)
