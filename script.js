const characterInput = document.getElementById("characterInput");
const totalCharacters = document.getElementById("totalCharacters");
const remainingCharacters = document.getElementById("remainingCharacters");
let darkMode = document.getElementById("toggle");
let lightMode = document.getElementById("lightMode");
let maxCharacters = 50;

darkMode.addEventListener("click", function() {
    if (document.documentElement.classList.contains("dark-mode")) {

        document.documentElement.classList.remove("dark-mode");
        characterInput.style.color = `#333`;
        characterInput.style.backgroundColor = `#eee`;
        document.getElementById("toggle").innerHTML = `Dark Mode`;
        darkMode.style.backgroundColor = `#333`;
        darkMode.style.color = `#eee`;

    } else {
        document.documentElement.classList.add("dark-mode");
        document.getElementById("toggle").innerHTML = `Light Mode`;
        characterInput.style.backgroundColor = `black`;
        characterInput.style.color = `#eee`;
        darkMode.style.backgroundColor = `#eee`;
        darkMode.style.color = `#333`;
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
        clearButton.style.fontSize = `12px`;
        clearButton.style.fontFamily = `'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif`;
        clearButton.style.fontWeight = `bold`;
        clearButton.style.backgroundColor = `red`;
        clearButton.style.color = `#eee`;
        clearButton.style.border = `none`;
        clearButton.style.borderRadius = `0.5rem`;
        clearButton.style.position = `absolute`;
        clearButton.style.padding = `10px 15px`;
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
