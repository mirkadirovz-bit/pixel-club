const assignments = {
  layout: "Сверстай визитку с заголовком, фотографией и ссылкой.",
  javascript: "Добавь на страницу кнопку, которая меняет текст приветствия.",
  deploy: "Измени заголовок сайта и проверь, что GitHub Pages показывает новую версию."
};

const track = document.querySelector("#track");
const suggestion = document.querySelector("#suggestion");

function updateSuggestion() {
  suggestion.textContent = assignments[track.value];
}

track.addEventListener("change", updateSuggestion);
updateSuggestion();
