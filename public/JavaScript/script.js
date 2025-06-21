// 頁面載入動畫
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelector('.page-loader').style.opacity = '0';
        setTimeout(() => {
            document.querySelector('.page-loader').style.display = 'none';
        }, 500);
    }, 100);
});

// 滾動進度條
// window.addEventListener('scroll', () => {
//     const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
//     const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
//     const scrolled = (winScroll / height) * 100;
//     document.querySelector('.progress-bar').style.width = scrolled + '%';
// });

// 平滑滾動
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navbarHeight = document.querySelector(".navbar").offsetHeight; // 取得 navbar 高度
            const targetPosition = target.getBoundingClientRect().top + window.scrollY; // 目標區塊的絕對位置
            window.scrollTo({
                top: targetPosition - navbarHeight - 25, // 多預留 20px，避免緊貼
                behavior: "smooth"
            });
        }
    });
});


// 作品放大視窗
// const modal = document.querySelector('.modal');
// const modalImg = document.querySelector('.modal-content');
// const modalClose = document.querySelector('.modal-close');

// galleryItems.forEach(item => {
//     item.addEventListener('click', () => {
//         const imgSrc = item.querySelector('img').src;
//         modalImg.src = imgSrc;
//         modal.style.display = 'block';
//         setTimeout(() => {
//             modal.classList.add('show');
//         }, 50);
//     });
// });

// modalClose.addEventListener('click', () => {
//     modal.classList.remove('show');
//     setTimeout(() => {
//         modal.style.display = 'none';
//     }, 300);
// });


