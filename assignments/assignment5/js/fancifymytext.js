function showAlert() {
    alert("Hello, world!");
}


function increaseFontSize() {
document.getElementById("userText").style.fontSize = "24pt"
}

function addFancyStyling(){
    const textAreaStyle = document.getElementById("userText").style;
    textAreaStyle.fontWeight = "bold";
    textAreaStyle.color = "blue";
    textAreaStyle.textDecoration = "underline";
}

function removeFancyStyling(){
    const textAreaStyle = document.getElementById("userText").style;
    textAreaStyle.fontWeight = "normal";
    textAreaStyle.color = "black";
    textAreaStyle.textDecoration = "none";
}

function applyMoo(){
    const textArea = document.getElementById("userText");
    let upperText = textArea.value.toUpperCase();
    let textArray = upperText.split(".");
    textArea.value = textArray.join("-moo.");
}