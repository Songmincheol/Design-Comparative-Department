document.addEventListener("DOMContentLoaded", () => {
    
    // ==================================================
    // SECTION 4 (sub1.html) : 멘토링 활동 기록 슬라이더
    // ==================================================
    
    // HTML 초기 상태와 동일하게 확장자를 .jpg로 통일합니다.
    const images = [
        "멘토링 이미지1.png",
        "멘토링 이미지2.png",
        "멘토링 이미지3.png",
        "멘토링 이미지4.png"
    ];
    
    let currentIndex = 0; 
    const sliderImage = document.getElementById("slider-image");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");

    // 요소들이 페이지에 있을 때만 실행 (에러 방지)
    if (sliderImage && prevBtn && nextBtn) {
        
        // 다음 버튼 클릭 시
        nextBtn.addEventListener("click", () => {
            currentIndex++;
            if (currentIndex >= images.length) {
                currentIndex = 0; // 배열 끝을 넘어가면 처음으로
            }
            sliderImage.src = images[currentIndex];
        });

        // 이전 버튼 클릭 시
        prevBtn.addEventListener("click", () => {
            currentIndex--;
            if (currentIndex < 0) {
                currentIndex = images.length - 1; // 처음에서 뒤로 가면 마지막으로
            }
            sliderImage.src = images[currentIndex];
        });
    }
});