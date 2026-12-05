'use strict';

/* Варіант 3 (табл. 1): рядки 1, 4, 5, 6, 7 табл. 2 —
   picture, city, country, postcode, email. */

const API_URL = 'https://randomuser.me/api/?results=5';

const button = document.getElementById('download');
const statusBox = document.getElementById('status');
const usersBox = document.getElementById('users');

function addLine(parent, label, value) {
    const p = document.createElement('p');
    p.textContent = label + ': ' + value;
    parent.appendChild(p);
}

function renderUser(user) {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = user.picture.large;
    img.alt = 'Фото користувача';
    card.appendChild(img);

    const info = document.createElement('div');
    info.className = 'info';
    addLine(info, 'City', user.location.city);
    addLine(info, 'Country', user.location.country);
    addLine(info, 'Postcode', user.location.postcode);
    addLine(info, 'E-mail', user.email);
    card.appendChild(info);

    usersBox.appendChild(card);
}

button.addEventListener('click', function () {
    statusBox.textContent = 'loading...';
    usersBox.innerHTML = '';

    fetch(API_URL)
        .then(function (response) {
            if (!response.ok) {
                throw new Error('HTTP ' + response.status);
            }
            return response.json();
        })
        .then(function (data) {
            data.results.forEach(renderUser);
            statusBox.textContent = 'success!';
        })
        .catch(function (error) {
            statusBox.textContent = 'error: ' + error.message;
        });
});
