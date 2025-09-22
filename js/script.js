// Articles array for loading
let article_1 = {
    'foto': 'https://itproger.com/img/news/1517501131.jpg',
    'title': 'Outdated Programming Languages That Are No Longer Worth Learning',
    'intro': 'There are many programming languages that have already become obsolete, but people still continue to learn them. In this article, we will tell you about 5 languages that are definitely not worth learning anymore, although many still do it.'
};

let article_2 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+2',
    'title': 'What to Choose: C++ or C#? What is Better to Start With?',
    'intro': 'Both languages are very similar to each other. This article will help put everything in its place.'
};

let article_3 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+3',
    'title': 'How to Create Your Own Cryptocurrency?',
    'intro': 'Creating your own cryptocurrency is a complex task that will require a lot of effort and time. We will tell you the general algorithm!'
};

let article_4 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+4',
    'title': 'Why Do We Need the Rust Programming Language?',
    'intro': 'Rust is gaining popularity, but many still don\'t understand its value and functions. We will tell you about the main advantages of the Rust programming language.'
};

let article_5 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+5',
    'title': '3 Logic Puzzles for a Real Programmer',
    'intro': 'Companies love to test young specialists with various logic puzzles. We have selected three interesting tasks that will make you think.'
};

let article_6 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+6',
    'title': 'TOP 10: A Selection of Hobbies for Programmers',
    'intro': 'We have selected 10 good hobbies to enjoy time outside of work, as well as improve the logical and creative abilities of the brain.'
};

let article_7 = {
    'foto': 'https://via.placeholder.com/500x300?text=Article+7',
    'title': 'SEO Promotion - A Sure Way to Improve Your Business',
    'intro': 'Website promotion is complex work that requires investments of both money and time. We will tell you about the right ways of SEO promotion to promote your website!'
};

let article_8 = {
    'foto': 'https://itproger.com/img/news/1516366532.jpg',
    'title': '10 Most Popular Websites Built with Django', 
    'intro': 'Django is gaining popularity and many large companies use it to create web projects. We have selected 10 popular websites built with Django.'
};

let articles = [article_1, article_2, article_3, article_4, article_5, article_6, article_7, article_8];

// Variables for load management
let currentArticleIndex = 0;
const articlesPerLoad = 4; // How many articles to load at once

// Function to create HTML markup for article card
function createArticleCard(article) {
    return `
        <div class="col-md-6">
            <div class="card h-100 hover-shadow">
                <img src="${article.foto}" class="card-img-top" alt="${article.title}">
                <div class="card-body">
                    <h5 class="card-title">${article.title}</h5>
                    <p class="card-text">${article.intro}</p>
                    <a href="#" class="btn btn-warning">Read More</a>
                </div>
            </div>
        </div>
    `;
}

// Function to load more articles
function loadMoreArticles() {
    const newsContainer = document.getElementById('news-container');
    const loadMoreBtn = document.getElementById('load-more-btn');
    
    // Determine how many articles are left
    const remainingArticles = articles.length - currentArticleIndex;
    
    // Determine how many articles to load this time
    const articlesToLoad = Math.min(articlesPerLoad, remainingArticles);
    
    // Add articles to container
    for (let i = 0; i < articlesToLoad; i++) {
        if (currentArticleIndex < articles.length) {
            const articleCard = createArticleCard(articles[currentArticleIndex]);
            newsContainer.innerHTML += articleCard;
            currentArticleIndex++;
        }
    }
    
    // Hide button if all articles are loaded
    if (currentArticleIndex >= articles.length) {
        loadMoreBtn.style.display = 'none';
    }
}

// Functions for managing fullscreen search
function openSearch() {
    document.getElementById('search-overlay').classList.add('active')
    document.getElementById('searchField').style.display = 'none';
}

function closeSearch() {
    document.getElementById('search-overlay').classList.remove('active')
    document.getElementById('searchField').style.display = 'block';
}

// Add event handlers after DOM loads
document.addEventListener('DOMContentLoaded', function() {
    
    // Handler for load more articles button
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreArticles);
    }
    
    // Handlers for search
    const searchTrigger = document.getElementById('search-trigger');
    const closeSearchBtn = document.getElementById('close-search');
    const searchOverlay = document.getElementById('search-overlay');
    
    if (searchTrigger) {
        searchTrigger.addEventListener('click', openSearch);
    }
    
    if (closeSearchBtn) {
        closeSearchBtn.addEventListener('click', closeSearch);
    }
    
    // Close search on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const searchOverlay = document.getElementById('search-overlay');
            if (searchOverlay && searchOverlay.classList.contains('active')) {
                closeSearch();
            }
        }
    });
});