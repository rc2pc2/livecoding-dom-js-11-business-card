const formElement = document.querySelector("form");

// * recupero gli elementi di input
// * per poter poi andare a recuperare il valore al loro interno
const titleInputElement = document.getElementById("title-field");
const nameInputElement = document.getElementById("name-field");
const companyInputElement = document.getElementById("company-field");
const roleInputElement = document.getElementById("role-field");
const emailInputElement = document.getElementById("email-field");
const phoneInputElement = document.getElementById("phone-field");
const companyPicInputElement = document.getElementById("company-pic-field");

// ( recupero gli elementi i cui contenuti voglio aggiornare
const titleCardElement = document.getElementById("title");
const nameCardElement = document.getElementById("name");
const companyCardElement = document.getElementById("company");
const roleCardElement = document.getElementById("role");
const emailCardElement = document.getElementById("email");
const phoneCardElement = document.getElementById("phone");
const companyPicCardElement = document.getElementById("company-pic");


// & prendo il form ed evito che l'evento di submit mi crei problemi
formElement.addEventListener("submit", function( event ){
  // @ blocco l'evento di submit di default per il form 
  event.preventDefault();
  
  // < per ogni elemento che voglio sovrascrivere 
  // < lo sovrascrivo con i dati aggiornati dai value degli input
  titleCardElement.textContent = titleInputElement.value + " ";
  nameCardElement.textContent = nameInputElement.value.trim();
  companyCardElement.textContent = companyInputElement.value + " ";
  roleCardElement.textContent = roleInputElement.value.trim();
  emailCardElement.textContent = emailInputElement.value.trim();
  phoneCardElement.textContent = phoneInputElement.value.trim();
  companyPicCardElement.src = companyPicInputElement.value.trim();

})

