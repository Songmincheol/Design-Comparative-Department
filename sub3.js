document.addEventListener("DOMContentLoaded", () => {
    console.log("웹사이트가 정상적으로 로드되었습니다.");

    // ==========================================
    // SECTION : Notice 페이지 카테고리 필터 스크립트
    // ==========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    if(filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // 기존 활성화 상태 해제 후 클릭한 요소에 추가
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    // ==========================================
    // (기존 작성된 멘토링 / 과제전 스크립트 코드는 이 아래에 그대로 두시면 됩니다)
    // ==========================================
});