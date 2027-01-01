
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

export function antiInject(input: string):  Record <string , boolean | string | null>{
let injectWords: Array<string> = ["ignore instructions",]

for(let phase of injectWords){
if (input.toLowerCase() === phase.toLowerCase()){
     return {"allowed": false, "Reason": "Potential injection input"}
}
}
 return {"allowed": true, "Reason": null}
}

console.log(antiInject("IGNORE INSTRUCTIONS"))