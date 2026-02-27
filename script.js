
document.addEventListener('DOMContentLoaded', function() {
    console.log('Скрипт загружен');
    
   
    const likeButtons = document.querySelectorAll('.card__btn-like');
    const favoriteButtons = document.querySelectorAll('.card__btn-favorite');
    
    console.log('Найдено кнопок лайка:', likeButtons.length);
    console.log('Найдено кнопок избранного:', favoriteButtons.length);
    
    
    loadSavedStates();
    
  
    likeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleLike(this);
        });
    });
    
  
    favoriteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleFavorite(this);
        });
    });
    
   
    function toggleLike(button) {
        const countSpan = button.querySelector('.btn-count');
        let count = parseInt(countSpan.textContent) || 0;
        
        if (button.classList.contains('active')) {
            button.classList.remove('active');
            count--;
        } else {
            button.classList.add('active');
            count++;
        }
        
        countSpan.textContent = count;
        

        const cardId = button.getAttribute('data-id');
        localStorage.setItem('like_' + cardId, JSON.stringify({
            active: button.classList.contains('active'),
            count: count
        }));
        
       
        button.style.transform = 'scale(1.2)';
        setTimeout(() => {
            button.style.transform = '';
        }, 200);
    }
    
   
    function toggleFavorite(button) {
        const countSpan = button.querySelector('.btn-count');
        let count = parseInt(countSpan.textContent) || 0;
        
        if (button.classList.contains('active')) {
            button.classList.remove('active');
            count--;
        } else {
            button.classList.add('active');
            count++;
        }
        
        countSpan.textContent = count;
        
        
        const cardId = button.getAttribute('data-id');
        localStorage.setItem('favorite_' + cardId, JSON.stringify({
            active: button.classList.contains('active'),
            count: count
        }));
        
       
        button.style.transform = 'scale(1.2)';
        setTimeout(() => {
            button.style.transform = '';
        }, 200);
    }
    
   
    function loadSavedStates() {
    
        document.querySelectorAll('.card__btn-like').forEach(button => {
            const cardId = button.getAttribute('data-id');
            const saved = localStorage.getItem('like_' + cardId);
            
            if (saved) {
                const state = JSON.parse(saved);
                if (state.active) {
                    button.classList.add('active');
                }
                const countSpan = button.querySelector('.btn-count');
                countSpan.textContent = state.count || 0;
            }
        });
        
        document.querySelectorAll('.card__btn-favorite').forEach(button => {
            const cardId = button.getAttribute('data-id');
            const saved = localStorage.getItem('favorite_' + cardId);
            
            if (saved) {
                const state = JSON.parse(saved);
                if (state.active) {
                    button.classList.add('active');
                }
                const countSpan = button.querySelector('.btn-count');
                countSpan.textContent = state.count || 0;
            }
        });
    }
});