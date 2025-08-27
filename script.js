const players = Array.from({ length: 200 }, (_, i) => `Player ${i + 1}`);
const pageSize = 50;
let page = 0;

const board = document.getElementById('board');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const pageInfo = document.getElementById('page-info');

function renderPage() {
    const start = page * pageSize;
    const slice = players.slice(start, start + pageSize);
    board.innerHTML = '';
    slice.forEach((name) => {
        const div = document.createElement('div');
        div.className = 'player';
        div.textContent = name;
        div.addEventListener('click', () => {
            div.classList.toggle('drafted');
        });
        board.appendChild(div);
    });
    pageInfo.textContent = `Page ${page + 1} of ${Math.ceil(players.length / pageSize)}`;
    prevBtn.disabled = page === 0;
    nextBtn.disabled = start + pageSize >= players.length;
}

prevBtn.addEventListener('click', () => {
    page -= 1;
    renderPage();
});

nextBtn.addEventListener('click', () => {
    page += 1;
    renderPage();
});

renderPage();
