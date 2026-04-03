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
    const character = randomizeArray(characters)
    const action = randomizeArray(actions)
    const location = randomizeArray(locations)
    const emotion = randomizeArray(emotions)

    characterText.textContent = `Character: ${character} `
    actionText.textContent = `Action: ${action}`
    locationText.textContent = `Location: ${location}`
    emotionText.textContent = `Emotion: ${emotion}`
}

function randomizeArray(array) {
    const arrayIdx = Math.floor(Math.random() * array.length)
    const item = array[arrayIdx]
    console.log(item)
    return item
}

button.addEventListener('click', generatePrompt)
