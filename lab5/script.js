'use strict';

const VARIANT = 3;

/* ================= Завдання 1: форма і регулярні вирази =================
   Варіант 3 за табл. 1: рядки 1, 4, 5, 6, 7 табл. 2:
   ПІБ, Телефон, ID-card, Факультет, Дата народження. */

const rules = [
    {
        id: 'fio', row: 'row-fio', title: 'ПІБ',
        regex: /^[А-ЯІЇЄҐ][а-яіїєґ'’-]+ [А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/,
        message: 'Формат: Прізвище І.Б. (наприклад, Старобінська В.С.)'
    },
    {
        id: 'phone', row: 'row-phone', title: 'Телефон',
        regex: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
        message: 'Формат: (ХХХ)-ХХХ-ХХ-ХХ'
    },
    {
        id: 'idcard', row: 'row-idcard', title: 'ID-card',
        regex: /^[A-ZА-ЯІЇЄҐ]{2} №\d{6}$/,
        message: 'Формат: дві літери, пробіл, №, 6 цифр (КВ №123456)'
    },
    {
        id: 'faculty', row: 'row-faculty', title: 'Факультет',
        regex: /^[A-ZА-ЯІЇЄҐ]{4}$/,
        message: 'Формат: 4 великі літери (ФІОТ)'
    },
    {
        id: 'birth', row: 'row-birth', title: 'Дата народження',
        regex: /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/,
        message: 'Формат: ДД.ММ.РРРР (30.12.2006)'
    }
];

const form = document.getElementById('form');
const result = document.getElementById('result');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    let allValid = true;
    const entered = [];

    rules.forEach(function (rule) {
        const row = document.getElementById(rule.row);
        const input = document.getElementById(rule.id);
        const errorBox = row.querySelector('.error');
        const value = input.value.trim();

        if (rule.regex.test(value)) {
            row.classList.remove('invalid');
            row.classList.add('valid');
            errorBox.textContent = '';
            entered.push({ title: rule.title, value: value });
        } else {
            allValid = false;
            row.classList.remove('valid');
            row.classList.add('invalid');
            errorBox.textContent = rule.message;
        }
    });

    result.innerHTML = '<h3>Введені дані</h3>';
    if (allValid) {
        entered.forEach(function (item) {
            const p = document.createElement('p');
            const b = document.createElement('b');
            b.textContent = item.title + ': ';
            p.appendChild(b);
            p.appendChild(document.createTextNode(item.value));
            result.appendChild(p);
        });
    } else {
        result.innerHTML += '<p class="hint">Є помилки. Виправте виділені рядки.</p>';
    }
});

/* ================= Завдання 2: таблиця 6×6 =================
   Варіант 3 (завд. 2): dblClick — зміна кольору клітинок головної діагоналі.
   Клітинка з номером варіанта — №3. */

const SIZE = 6;
const grid = document.getElementById('grid');
const palette = document.getElementById('palette');

// Заповнення таблиці номерами 1..36 по рядках
for (let r = 0; r < SIZE; r++) {
    const tr = grid.insertRow();
    for (let c = 0; c < SIZE; c++) {
        const td = tr.insertCell();
        td.textContent = r * SIZE + c + 1;
    }
}

const target = grid.rows[Math.floor((VARIANT - 1) / SIZE)].cells[(VARIANT - 1) % SIZE];

function randomColor() {
    const channel = function () { return Math.floor(Math.random() * 256); };
    return 'rgb(' + channel() + ', ' + channel() + ', ' + channel() + ')';
}

// наведення: випадковий колір
target.addEventListener('mouseover', function () {
    target.style.backgroundColor = randomColor();
});

// Click: колір з палітри
target.addEventListener('click', function () {
    target.style.backgroundColor = palette.value;
});

// dblClick: клітинки головної діагоналі
target.addEventListener('dblclick', function () {
    for (let i = 0; i < SIZE; i++) {
        grid.rows[i].cells[i].style.backgroundColor = palette.value;
    }
});
