import {stringValidation} from './inputChecks.ts'



function agentData(input: string): Record <string, boolean | string | null> {

    if(stringValidation(input) === false){
        return {"allowed": false, "Reason": "invalid input"}
    }
    return {"allowed": true, "Reason": null}
}
