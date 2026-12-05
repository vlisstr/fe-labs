'use strict';

/* ---------- Завдання 1 ----------
   Номер елемента: (n mod 10) + 1. Для n = 63 (варіант 3 теж дає 4) це 4-й елемент сторінки,
   абзац «Хобі:». Наступний елемент — перший пункт списку хобі. */

const n = 63;
const elementNumber = (n % 10) + 1; // = 4, у HTML це елемент з id="hobby-title"

// Дві схеми кольорів, які змінюються при кожному кліку
const schemeA = { background: 'blue', color: 'white' };
const schemeB = { background: 'lime', color: 'black' };

let firstToggled = false;
let secondToggled = false;

function applyScheme(el, scheme) {
    el.style.backgroundColor = scheme.background;
    el.style.color = scheme.color;
}

// 4-й елемент: getElementById()
const hobbyTitle = document.getElementById('hobby-title');
hobbyTitle.addEventListener('click', function () {
    firstToggled = !firstToggled;
    applyScheme(hobbyTitle, firstToggled ? schemeA : schemeB);
});

// наступний елемент: querySelector()
const firstHobby = document.querySelector('#hobby-list li');
firstHobby.addEventListener('click', function () {
    secondToggled = !secondToggled;
    applyScheme(firstHobby, secondToggled ? schemeB : schemeA);
});

/* ---------- Завдання 2: кнопки під зображенням ---------- */

const gallery = document.getElementById('gallery');
const STEP = 40;      // зміна ширини, px
const MIN_WIDTH = 60; // мінімальна ширина, px

function lastImage() {
    const images = gallery.getElementsByTagName('img');
    return images.length ? images[images.length - 1] : null;
}

// Додати: нове зображення під попередніми
document.getElementById('btn-add').addEventListener('click', function () {
    const source = document.getElementById('photo') || lastImage();
    const img = document.createElement('img');
    img.src = source ? source.src : '../lab1/images/paris.jpg';
    img.alt = 'Фото Парижа';
    img.style.width = '420px';
    gallery.appendChild(img);
});

// Збільшити останнє зображення
document.getElementById('btn-grow').addEventListener('click', function () {
    const img = lastImage();
    if (img) {
        img.style.width = (img.clientWidth + STEP) + 'px';
    }
});

// Зменшити останнє зображення
document.getElementById('btn-shrink').addEventListener('click', function () {
    const img = lastImage();
    if (img) {
        img.style.width = Math.max(MIN_WIDTH, img.clientWidth - STEP) + 'px';
    }
});

// Видалити останнє зображення
document.getElementById('btn-delete').addEventListener('click', function () {
    const img = lastImage();
    if (img) {
        img.remove();
    }
});
