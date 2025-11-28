const passWord=document.getElementById('password');
const btn=document.getElementById('btn');
const length=12;
const upperCase="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const lowerCase="abcdefghijklmnopqrstuvwxyz"
const numbers="0123456789"
const specilaCharacter="&#!?£$@"


const allChars=upperCase+lowerCase+numbers+specilaCharacter;

btn.onclick=function(){

    let password=''
    password+= upperCase[Math.floor(Math.random()*upperCase.length)]
    password+= lowerCase[Math.floor(Math.random()*lowerCase.length)]
    password+= numbers[Math.floor(Math.random()*numbers.length)]
    password+= specilaCharacter[Math.floor(Math.random()*specilaCharacter.length)]

    while(length>password.length){
        password+=allChars[Math.floor(Math.random()*allChars.length)]
    }

    passWord.value=password;

}

function copyPassword(){
    passWord.select();
    document.execCommand("copy");


}