const characterInput = document.getElementById("characterInput");
const totalCharacters = document.getElementById("totalCharacters");
const remainingCharacters = document.getElementById("remainingCharacters");
let darkMode = document.getElementById("toggle");
let maxCharacters = 50;

darkMode.addEventListener("click", function() {
    if (darkMode) {
        document.documentElement.classList.add("dark-mode");
        characterInput.style.backgroundColor = `#333`;
        characterInput.style.color = `white`;
    } else {
        document.documentElement.classList.remove("dark-mode");
    }
}, [darkMode]);

characterInput.addEventListener("input", function() {
    const characterCount = characterInput.value.length;
    const remainingCharactersCount = maxCharacters - characterCount;
    totalCharacters.textContent = `Total Characters: ${characterCount}`;
    remainingCharacters.textContent = `Remaining: ${remainingCharactersCount}`;

    if (remainingCharactersCount === 0) {
        alert("You have exceeded the maximum character limit of 50 characters.");
        characterInput.disabled = true;
        const clearButton = document.createElement("clearButton");
        clearButton.style.fontSize = `15px`;
        clearButton.style.fontFamily = `'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif`;
        clearButton.style.fontWeight = `bold`;
        clearButton.style.backgroundColor = `darkblue`;
        clearButton.style.color = `white`;
        clearButton.style.border = `none`;
        clearButton.style.borderRadius = `0.5rem`;
        clearButton.style.position = `absolute`;
        clearButton.style.padding = `10px 20px`;
        clearButton.textContent = `clear`;
        clearButton.style.cursor = `pointer`;

        clearButton.addEventListener("click", function() {
            characterInput.value = ``;
            totalCharacters.textContent = `Total Characters: `;
            remainingCharacters.textContent = `Remaining: ${maxCharacters}`;
            characterInput.disabled = false;
            clearButton.remove();
        });

        document.body.appendChild(clearButton);

    } else {

        characterInput.disabled = false;

    }
});
