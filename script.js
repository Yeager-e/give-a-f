let text = document.createElement('p');
text.textContent = "Press the button to see how many fucks I give today!"
let button = document.createElement('button');
button.textContent = "I am the button"
function conversion(){
    text.textContent = "I give 0 fucks today"
}
 button.onclick = conversion;

document.body.appendChild(text);
document.body.appendChild(button);
