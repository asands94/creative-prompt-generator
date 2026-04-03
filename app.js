const characters = [
    'vampire',
    'dragon',
    'witch',
    'wizard',
    'duck',
    'frog',
    'fish',
    'person',
    'werewolf',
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
]
const locations = [
    'barn',
    'house',
    'apartment',
    'forest',
    'cabin',
    'city',
    'cemetery',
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

const button = document.querySelector('button')
const characterText = document.querySelector('.character')
const actionText = document.querySelector('.action')
const locationText = document.querySelector('.location')
const emotionText = document.querySelector('.emotion')

function generatePrompt() {
    const characterIdx = randomizeArray(characters)
    const character = characters[characterIdx]

    const actionIdx = randomizeArray(actions)
    const action = actions[actionIdx]

    const locationIdx = randomizeArray(locations)
    const location = locations[locationIdx]

    const emotionIdx = randomizeArray(emotions)
    const emotion = emotions[emotionIdx]

    characterText.textContent = `Character: ${character} `
    actionText.textContent = `Action: ${action}`
    locationText.textContent = `Location: ${location}`
    emotionText.textContent = `Emotion: ${emotion}`
}

function randomizeArray(array) {
    return Math.floor(Math.random() * array.length)
}

button.addEventListener('click', generatePrompt)
