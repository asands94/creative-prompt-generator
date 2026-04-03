const characters = [
    { type: 'animal', name: 'duck' },
    { type: 'animal', name: 'frog' },
    { type: 'animal', name: 'fish' },
    { type: 'supernatural-being', name: 'vampire' },
    { type: 'supernatural-being', name: 'witch' },
    { type: 'supernatural-being', name: 'wizard' },
    { type: 'supernatural-being', name: 'werewolf' },
    { type: 'human', name: 'child' },
    { type: 'human', name: 'teenager' },
    { type: 'human', name: 'adult' },
    { type: 'human', name: 'elder' },
    { type: 'supernatural-creature', name: 'dragon' },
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
const inputs = document.querySelectorAll('input')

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
    let inputType = []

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

button.addEventListener('click', generatePrompt)
