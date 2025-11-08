const display=document.getElementById("myInput");

function appendToDisplay(input){
    display.value+=input;
}
function Clear(){
    display.value="";
}

function calculate(){
    try{
        display.value=eval(display.value);
    }
    catch(error){
        display.value="error";
    }
}

function removeLast() {
    display.value = display.value.slice(0, -1);  // Removes the last character
}