//Random password Generator
function generatePassword(length, includeNumbers, includeUppercase, includeLowercase, includeSymbols){
    
    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolchars = "!#$%^&*()?";

    let allowedChars = "";
    let password = "";

    //Allowed Characters
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includeUppercase ? uppercaseChars : "";
    allowedChars += includeLowercase ? lowercaseChars : "";
    allowedChars += includeSymbols ? symbolchars : "";

    if(length <= 0){
        return `(passwords must be atleast 1)`;
    }
    
    if(allowedChars.length === 0){
        return `(At least 1 set of character needs to be selected!)`;
    }

    for(let i = 0; i < length; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }
    return password;
}

const passwordLength = 10;
const includeNumbers = true;
const includeUppercase = true;
const includeLowercase = true;
const includeSymbols = true;

const password = generatePassword(passwordLength, 
                                  includeNumbers, 
                                  includeUppercase, 
                                  includeLowercase, 
                                  includeSymbols);

console.log(`Your password is ${password}`);                                  