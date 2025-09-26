
function calculateTotal() {
    
let bill = document.getElementById("bill").value;
let tip = document.getElementById("tip").value;

if (bill === "" || tip === "") {
    document.getElementById("total").innerHTML = "Please enter valid values for both fields.";
    return;
}

let totalValue = bill*(1+tip/100);

document.getElementById("total").innerHTML=totalValue.toFixed(2);
 
}

let textarea = document.getElementById("textarea");
let totalCharacters= document.getElementById("totalCharacters");
let remainingCharacters= document.getElementById("remainingCharacters");

textarea.addEventListener("keyup", ()=>{
    updateCounter();
})
updateCounter;

function updateCounter(){
    totalCharacters.innerHTML = textarea.value.length;
    remainingCharacters.innerHTML= textarea.getAttribute("maxlength") - textarea.value.length;
}

function submitFeedback(){
    if(!textarea.value){
        alert("Please enter your feedback.");
        return;
    }
    else{
        alert("Thank you for your feedback!");
    }
}