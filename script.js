// Таблица: название лабораторной работы и оценка
const labs = [
    ["Редактор оружия", 100],
    ["Игра нонограмма", 90],
    ["Демонстрация работы списков на pascal", 100],
    ["Имитационное моделирование МСО", 86],
    ["Имитационное моделирование клеточных автоматов", 100],
    ["Интерпретатор", 72],
    ["Решение задач квадратичного программирования методом Вульфа-Таккера", 32]
];

// Поиск максимального балла
function findMax(scores) {
    let max = scores[0];
    for (let i = 1; i < scores.length; i++) {
        if (scores[i] > max) {
            max = scores[i];
        }
    }
    return max;
}

// Фильтрация: только баллы 80 и выше
function filterHighScores(scores) {
    const highScores = [];
    for (let i = 0; i < scores.length; i++) {
        if (scores[i] >= 80) {
            highScores.push(scores[i]);
        }
    }
    return highScores;
}

// Сумма баллов
function calculateSum(scores) {
    let sum = 0;
    for (let i = 0; i < scores.length; i++) {
        sum += scores[i];
    }
    return sum;
}

// Вывод таблицы на страницу и заполнение массива оценок
const tableBody = document.getElementById("scores-body");
const scores = [];
for (let i = 0; i < labs.length; i++) {
    const row = tableBody.insertRow();
    row.insertCell().textContent = labs[i][0];
    row.insertCell().textContent = labs[i][1];
    scores.push(labs[i][1]);
}

// Подсчёт неудовлетворительных работ (меньше 50)
let badCount = 0;
for (let i = 0; i < scores.length; i++) {
    if (scores[i] < 50) {
        badCount++;
    }
}

const average = calculateSum(scores) / scores.length;

const studentName = prompt("Введите ваше имя:") || "студент";
alert("Здравствуйте, " + studentName + "! У вас " + filterHighScores(scores).length +
    " отличных работ, максимальный балл – " + findMax(scores));

console.log("Средний балл: " + average.toFixed(2));
console.log("Количество неудовлетворительных работ: " + badCount);

if (average >= 85) {
    console.log("Отличный результат! Продолжайте в том же духе!");
}
