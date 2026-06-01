document.addEventListener("DOMContentLoaded", () => {
    // 페이지 로드 시 부드럽게 나타나는 페이드 인(Fade-in) 효과
    const introWrap = document.querySelector('.intro-wrap');
    
    // CSS에 transition 부여
    introWrap.style.transition = "opacity 1.2s ease-in-out";
    
    // 약간의 딜레이 후 불투명도를 1로 변경하여 나타나게 함
    setTimeout(() => {
        introWrap.style.opacity = "1";
    }, 100);
});