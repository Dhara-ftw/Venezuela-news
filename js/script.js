// Load and display articles
const articlesData = [
  {
    "title": "Venezuela fortalece relaciones comerciales con países de la región",
    "excerpt": "El gobierno venezolano anunció nuevos acuerdos comerciales con Colombia y Brasil. Los tratados buscan fortalecer la economía regional y promover el de...",
    "url": "https://colzf.github.io/venezuela-news/articles/2026-01-12-venezuela-fortalece-relaciones-comerciales-con-paí.html",
    "image_url": "../images/test.jpg",
    "category": "POLÍTICA",
    "category_class": "politica",
    "date": "12/01/2026"
  }
];

function createArticleCard(article) {
    const card = document.createElement('div');
    card.className = 'article-card';
    card.style.animationDelay = `${article.index * 0.1}s`;

    card.innerHTML = `
        <img src="${article.image_url}" alt="${article.title}">
        <div class="article-card-content">
            <div class="article-meta">
                <span class="category-badge ${article.category_class}">${article.category}</span>
                <span>📅 ${article.date}</span>
            </div>
            <h3>${article.title}</h3>
            <p>${article.excerpt}</p>
            <a href="${article.url}" class="read-more">
                Leer más →
            </a>
        </div>
    `;

    return card;
}

function loadArticles() {
    const container = document.getElementById('articlesContainer');
    if (!container) return;

    articlesData.forEach((article, index) => {
        article.index = index;
        const card = createArticleCard(article);
        container.appendChild(card);
    });
}

// Load articles when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadArticles);
} else {
    loadArticles();
}
