let length = document.getElementById('length')

let lengthValue=0;


const archive = {
 'letter' : 'abcdefghijklmnopqrstuvwxyz',
 'number': '12345767890',
  'symbol' : '!@#$%^&*()_+{}|":><?/;~`'
}

let useLetter = false;
let useNumber = false;
let useSymbol = false;
// let password = "";

   
  let useLetterDOM = document.getElementById("useLetter")
  let useNumberDOM = document.getElementById("useNumber")
  let useSymbolDOM = document.getElementById("useSymbol")
  let passwordDOM = document.getElementById("password")

   useLetterDOM.addEventListener("change",function(i){
   useLetter = !useLetter  ;
   console.log(useLetter)
  })
       
 
   useNumberDOM.addEventListener("change",function(i){
   useNumber= !useNumber;
   console.log(useNumber)
  })


  
   useSymbolDOM.addEventListener("change",function(i){
   useSymbol = !useSymbol;
   console.log(useSymbol)
  })

   
 

  length.addEventListener("input",function(i){ 
  const inputlenght = i.target.value;
   lengthValue = parseInt(inputlenght)
   console.log(lengthValue)
 } )

function generatePassword()
{
    // passwordDOM.value='password111'


      let processpassword = "";
      let GeneratedPassword = "";



      if (useLetter){
        processpassword += archive.letter 
        console.log(processpassword)
      }
        if (useNumber){
        processpassword += archive.number
        console.log(processpassword)
     }
     if (useSymbol){
        processpassword += archive.symbol
        console.log(processpassword)
      }
   
      for(let index = 0; index < lengthValue; index++){
         i = Math.floor(Math.random()*processpassword.length);
   

    GeneratedPassword += processpassword[i];
   }
   console.log(GeneratedPassword)
     passwordDOM.value = GeneratedPassword;

 }