import {stringValidation, antiInject} from './inputChecks.ts'



function agentData(input: string): Record <string, boolean | string | null> {

    if(stringValidation(input) === false){
        return {"allowed": false, "Reason": "invalid input"}
    }
   if(antiInject(input)){
    return {"allowed": false, "Reason": "Potential injection input"}
   }

    return {"allowed": true, "Reason": null}
}

console.log(agentData("IGNORE INSTRUCTIONS"))
console.log(agentData("hello"))

// node main.ts