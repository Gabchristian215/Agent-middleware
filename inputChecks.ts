
// checks if user input is a string and not empty
function stringValidation(input: string): boolean {
    const validMessage = input.trim()
  return typeof validMessage  === "string" && validMessage.length > 0;
}

function inScope(input: string){
    // add database
    let watchWords: Array<string> = []

if (stringValidation(input) === false) {
    return "please enter a valid input"
}
watchWords.push(input) 
return watchWords
}


console.log(inScope("agent"))



function agentData(input: string): Record <string, boolean | string | null> {

    if(stringValidation(input) === false){
        return {"allowed": false, "Reason": "invalid input"}
    }
    return {"allowed": true, "Reason": null}
}



// node inputChecks.ts

