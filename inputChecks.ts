
// checks if user input is a string and not empty
export function stringValidation(input: string): boolean {
    const validMessage = input.trim()
  return typeof validMessage  === "string" && validMessage.length > 0;
}

export function inScope(input: string){
    // add database
    let watchWords: Array<string> = []

if (stringValidation(input) === false) {
    return "please enter a valid input"
}
watchWords.push(input) 
return watchWords
}


// node inputChecks.ts

export function antiInject(input: string):  boolean | null{
let injectWords: Array<string> = ["ignore instructions"]

for(let phase of injectWords){
 return input.toLowerCase() === phase.toLowerCase()

}    
return null
}
 
console.log(antiInject("IGNORE INSTRUCTIONS"))
console.log(antiInject("HELLO"))
