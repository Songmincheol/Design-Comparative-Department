document.addEventListener("DOMContentLoaded", () => {
    
    // ==================================================
    // SECTION 2 : 멘토링 / 과제전 토글 스크립트
    // ==================================================
    const btnMentoring = document.getElementById("toggle-mentoring");
    const btnExhibition = document.getElementById("toggle-exhibition");
    const gridMentoring = document.getElementById("mentoring-grid");
    const gridExhibition = document.getElementById("exhibition-grid");

    // 요소들이 모두 존재하는지 확인 후 실행 (에러 방지)
    if (btnMentoring && btnExhibition && gridMentoring && gridExhibition) {
        
        // 멘토링 버튼 클릭 시
        btnMentoring.addEventListener("click", () => {
            // 버튼 활성화 디자인 변경
            btnMentoring.classList.add("active");
            btnExhibition.classList.remove("active");
            
            // 멘토링 그리드 보이기, 과제전 숨기기
            gridMentoring.classList.remove("hidden");
            gridExhibition.classList.add("hidden");
        });

        // 과제전(Exhibition) 버튼 클릭 시
        btnExhibition.addEventListener("click", () => {
            // 버튼 활성화 디자인 변경
            btnExhibition.classList.add("active");
            btnMentoring.classList.remove("active");
            
            // 과제전 그리드 보이기, 멘토링 숨기기
            gridExhibition.classList.remove("hidden");
            gridMentoring.classList.add("hidden");
        });
    }

    // ==================================================
    // SECTION 3 : 유튜브 슬라이더 스크롤바 연동
    // ==================================================
    const slider = document.getElementById("yt-slider");
    const sliderThumb = document.getElementById("slider-thumb");

    if (slider && sliderThumb) {
        // 트랙의 총 넓이(120px)에서 썸의 넓이(60px)를 뺀 값 = 슬라이더 바가 최대로 움직일 수 있는 픽셀
        const maxThumbTranslate = 60; 

        slider.addEventListener("scroll", () => {
            // 슬라이더가 실제로 스크롤될 수 있는 최대 너비
            const maxScrollLeft = slider.scrollWidth - slider.clientWidth;
            
            if (maxScrollLeft <= 0) return;

            // 현재 스크롤된 비율 계산 (0 ~ 1)
            const scrollPercent = slider.scrollLeft / maxScrollLeft;

            // 비율에 맞춰 하단 썸네일바 위치(X) 변경
            const thumbPosition = scrollPercent * maxThumbTranslate;
            sliderThumb.style.transform = `translateX(${thumbPosition}px)`;
        });
    }
});