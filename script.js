//Script for random message generator
//Storing arrays inside an object
const messageData = {
    beginnings: [
        "The stars say",
        "Daily reminder:",
        "Here's a thought:"
    ],
    middles: [
        "you are stronger than you think",
        "today is a great day to try something new",
        "the universe is on your side"
    ],
    endings: [
        "- never give up!",
        "- go and shine!",
        "- slay the day!"
    ]
};

//function to get a random element
const getRandomElement = (arr) => {
    return arr[Math.floor(Math.random() * arr.length)];
}
console.log(getRandomElement(messageData.beginnings))
console.log(getRandomElement(messageData.middles))
console.log(getRandomElement(messageData.endings))