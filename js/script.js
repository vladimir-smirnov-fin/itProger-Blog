// Массив статей для подгрузки
let article_1 = {
    'foto': 'https://itproger.com/img/news/1517501131.jpg',
    'title': 'Устаревшие языки, которые уже не стоит изучать',
    'intro': 'Есть много ЯП, которые уже отжили свое, но их все равно продолжают изучать. В этой статье мы расскажем про 5 языков, которые уже точно не стоит изучать, хотя многие до сих пор делают это.'
};

let article_2 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+2',
    'title': 'Что выбрать C++ или C#? С чего лучше начать?',
    'intro': 'Между собой оба языка очень похожи. Статья поможет расставить всё по своим местам.'
};

let article_3 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+3',
    'title': 'Как создать свою криптовалюту?',
    'intro': 'Создание собственной криптовалюты это сложная задача, на которую уйдет не мало сил и времени. Мы расскажем вам общий алгоритм!'
};

let article_4 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+4',
    'title': 'Зачем нужен язык программирования Rust?',
    'intro': 'Rust набирает популярность, но при этом многие до сих пор не понимают его ценности и функций. Мы расскажем про основные преимущества языка программирования Rust.'
};

let article_5 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+5',
    'title': '3 логические задачи для настоящего программиста',
    'intro': 'Компании любят проверять молодых специалистов на различные логические задачи. Мы подобрали три интересных задачи, которые заставят вас задуматься.'
};

let article_6 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+6',
    'title': 'ТОП 10: Подборка хобби для программиста',
    'intro': 'Мы подобрали 10 хороших хобби, чтобы можно было с удовольствием провести время вне работы, а также улучшить логические и креативные способности мозга.'
};

let article_7 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+7',
    'title': 'CEO-продвижение – верный способ улучшить свой бизнес',
    'intro': 'Продвижение сайта это сложная работа, требующая вложений как денег, так и времени. Мы расскажем про верные способы CEO-продвижения, позволяющие раскрутить сайт!'
};

let article_8 = {
    'foto': 'https://itproger.com/img/news/1516366532.jpg',
    'title': '10 самых популярных сайтов написанных на Django', 
    'intro': 'Django набирает популярность и многие крупные компании используют его для создания веб проектов. Мы подобрали 10 популярных сайтов, написанных на Django.'
};

let articles = [article_1, article_2, article_3, article_4, article_5, article_6, article_7, article_8];

// Переменные для управления подгрузкой
let currentArticleIndex = 0;
const articlesPerLoad = 4; // Сколько статей подгружать за один раз

// Функция для создания HTML-разметки карточки статьи
function createArticleCard(article) {
    return `
        <div class="col-md-6">
            <div class="card h-100 hover-shadow">
                <img src="${article.foto}" class="card-img-top" alt="${article.title}">
                <div class="card-body">
                    <h5 class="card-title">${article.title}</h5>
                    <p class="card-text">${article.intro}</p>
                    <a href="#" class="btn btn-warning">Читать далее</a>
                </div>
            </div>
        </div>
    `;
}

// Функция для подгрузки статей
function loadMoreArticles() {
    const newsContainer = document.getElementById('news-container');
    const loadMoreBtn = document.getElementById('load-more-btn');
    
    // Определяем, сколько статей осталось
    const remainingArticles = articles.length - currentArticleIndex;
    
    // Определяем, сколько статей загрузить в этот раз
    const articlesToLoad = Math.min(articlesPerLoad, remainingArticles);
    
    // Добавляем статьи в контейнер
    for (let i = 0; i < articlesToLoad; i++) {
        if (currentArticleIndex < articles.length) {
            const articleCard = createArticleCard(articles[currentArticleIndex]);
            newsContainer.innerHTML += articleCard;
            currentArticleIndex++;
        }
    }
    
    // Скрываем кнопку, если все статьи загружены
    if (currentArticleIndex >= articles.length) {
        loadMoreBtn.style.display = 'none';
    }
}


// Функции для управления полноэкранным поиском
function openSearch() {
    document.getElementById('search-overlay').classList.add('active')
    document.getElementById('searchField').style.display = 'none';
}

function closeSearch() {
    document.getElementById('search-overlay').classList.remove('active')
    document.getElementById('searchField').style.display = 'block';
}

// Добавляем обработчики событий после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // Обработчик для кнопки подгрузки статей
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreArticles);
    }
    
    // Обработчики для поиска
    const searchTrigger = document.getElementById('search-trigger');
    const closeSearchBtn = document.getElementById('close-search');
    const searchOverlay = document.getElementById('search-overlay');
    
    if (searchTrigger) {
        searchTrigger.addEventListener('click', openSearch);
    }
    
    if (closeSearchBtn) {
        closeSearchBtn.addEventListener('click', closeSearch);
    }
    
    // Закрытие поиска по клавише ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const searchOverlay = document.getElementById('search-overlay');
            if (searchOverlay && searchOverlay.classList.contains('active')) {
                closeSearch();
            }
        }
    });
});