
let captcha="";

function generateCaptcha(){

const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

captcha="";

for(let i=0;i<6;i++){
captcha+=chars.charAt(Math.floor(Math.random()*chars.length));
}

document.getElementById("captcha").innerHTML=captcha;

}

generateCaptcha();

function verifyCaptcha(){

const input=document.getElementById("captchaInput").value.trim();

if(input===captcha){

window.location.href="result.html";

}else{

document.getElementById("message").innerHTML="Incorrect CAPTCHA";

generateCaptcha();

document.getElementById("captchaInput").value="";

}

}