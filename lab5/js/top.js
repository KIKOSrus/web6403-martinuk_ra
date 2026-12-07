const TOP_URL = 'http://localhost:8080/top';
const REFRESH_INTERVAL_MS =  60 * 5 * 1000;

const topBody = document.getElementById('topBody');
const topStatus = document.getElementById('topStatus');

function renderTable(items) {
    topBody.innerHTML = '';

    items.forEach((item) => {
        const row = document.createElement('tr');

        const rankCell = document.createElement('td');
        rankCell.className = 'center rank';
        rankCell.textContent = item.rank;

        const titleCell = document.createElement('td');
        titleCell.className = 'left';
        titleCell.textContent = item.title;

        const authorCell = document.createElement('td');
        authorCell.className = 'center';
        authorCell.textContent = item.author;

        const scoreCell = document.createElement('td');
        scoreCell.className = 'right';
        scoreCell.textContent = item.score;

        row.append(rankCell, titleCell, authorCell, scoreCell);
        topBody.appendChild(row);
    });
}

async function loadTop() {
    topStatus.textContent = 'Загрузка';
    topStatus.className = 'form-status';

    try {
        const response = await fetch(TOP_URL);

        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status}`);
        }

        const result = await response.json();
        renderTable(result.data);

        const time = new Date().toLocaleTimeString('ru-RU');
        topStatus.textContent = `Обновление в ${time}`;
    } catch (error) {
        topStatus.textContent = `Ошибка загрузки данных: ${error.message}.`;
        topStatus.className = 'form-status error';
    }
}

loadTop();

setInterval(loadTop, REFRESH_INTERVAL_MS);