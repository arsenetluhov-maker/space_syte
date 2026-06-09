const imagesData = [
    { id: 1, title: "Туманность Орла", desc: "Столпы творения — место рождения новых звёзд.", likes: 0, img: "https://spacegid.com/wp-content/uploads/2017/05/Tumannost-Oryol-M16.jpg" },
    { id: 2, title: "Млечный Путь", desc: "Наша галактика, видимая из пустыни Атакама.", likes: 0, img: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Artist%E2%80%99s_impression_of_the_Milky_Way.jpg" },
    { id: 3, title: "Чёрная дыра", desc: "Визуализация гравитационного линзирования.", likes: 0, img: "https://static.tildacdn.com/tild3764-3464-4232-a238-643765383162/6___________1.jpg" },
    { id: 4, title: "Земля из космоса", desc: "Вид на рассвет из иллюминатора МКС.", likes: 0, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYUwQJEqbp7LLHYLxkxeJsjNRLJ9AgoOa9jg&s" },
    { id: 5, title: "Сверхновая", desc: "Взрыв звезды в далёкой галактике.", likes: 0, img: "https://im2.kommersant.ru/Issues.photo/OGONIOK/2017/021/KMO_121006_05886_1_t218_232642.jpg" },
    { id: 6, title: "Луна", desc: "Поверхность нашего естественного спутника.", likes: 0, img: "https://www.gmik.ru/wp-content/uploads/2015/10/Full-Moon.jpg" }
];

let totalLikes = 0;

function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '';
    imagesData.forEach(img => {
        const card = document.createElement('article');
        card.className = 'image-card';
        card.dataset.id = img.id;
        card.innerHTML = `
            <div class="card-img">
                <img src="${img.img}" alt="${img.title}" loading="lazy">
            </div>
            <div class="card-content">
                <h3>${img.title}</h3>
                <p class="image-description">${img.desc}</p>
                <div class="like-area">
                    <button class="like-btn" data-id="${img.id}">
                        <i class="far fa-heart"></i> <span class="like-count">${img.likes}</span>
                    </button>
                    <span class="stats-badge"><i class="fas fa-star"></i> космос</span>
                </div>
            </div>
        `;
        galleryGrid.appendChild(card);
    });
    
    attachLikeEvents();
    updateCounters();
}

function attachLikeEvents() {
    const likeBtns = document.querySelectorAll('.like-btn');
    likeBtns.forEach(btn => {
        btn.removeEventListener('click', likeHandler);
        btn.addEventListener('click', likeHandler);
    });
}

function likeHandler(e) {
    const btn = e.currentTarget;
    const id = parseInt(btn.dataset.id);
    const image = imagesData.find(i => i.id === id);
    if (!image) return;
    
    const likeSpan = btn.querySelector('.like-count');
    let currentLikes = image.likes;
    
    if (btn.classList.contains('liked')) {
        image.likes--;
        totalLikes--;
        btn.classList.remove('liked');
        btn.style.transform = 'scale(0.95)';
    } else {
        image.likes++;
        totalLikes++;
        btn.classList.add('liked');
        btn.style.transform = 'scale(1.05)';
    }
    
    if (likeSpan) likeSpan.textContent = image.likes;
    setTimeout(() => { if(btn) btn.style.transform = ''; }, 150);
    
    updateCounters();
}

function updateCounters() {
    const photoCounter = document.getElementById('photo-counter');
    const totalLikesSpan = document.getElementById('total-likes-counter');
    if (photoCounter) photoCounter.textContent = imagesData.length;
    if (totalLikesSpan) totalLikesSpan.textContent = totalLikes;
}

function highlightNavOnScroll() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 120;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.style.background = '';
            link.style.color = '';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.background = '#ff914d';
                link.style.color = '#0a0f1a';
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    initContactForm();
    highlightNavOnScroll();
    

    const jsStatus = document.querySelector('.js-status');
    if (jsStatus) jsStatus.innerHTML = '<i class="fas fa-check-circle"></i> JavaScript активен | Космос ждёт!';
    
    console.log('✅ Сайт о космосе готов: главная, галерея (Grid+лайки), контакты (псевдоклассы/элементы)');
});