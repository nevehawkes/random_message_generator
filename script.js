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
//console.log(getRandomElement(messageData.beginnings))
//console.log(getRandomElement(messageData.middles))
//console.log(getRandomElement(messageData.endings))

//Generator function using loop and switch
const generateMessage = () => {
    let finalMessage = "";
    //Loop through the arrays
    for (let phrase in messageData) {
        let randomPhrase = getRandomElement(messageData[phrase]);
        switch (phrase) {
            case "beginnings":
            finalMessage += randomPhrase + " "; //beginning will start the message
            break;
            case "middles":
            finalMessage += randomPhrase + " "; //middle follows on from beginning
            case "endings":
            finalMessage += randomPhrase + " "; //ending finishes the message
            break;
            default:
            finalMessage += randomPhrase + " "; //default incase new array is added
        }
    }
    console.log(finalMessage.trim());
}
console.log(generateMessage());