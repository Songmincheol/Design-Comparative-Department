document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // SECTION 3 (sub2.html): 역대 과제전 수상작 연도별 탭 전환
    // ==========================================
    const yearTabs = document.querySelectorAll('.year-tab');
    const archiveGrids = document.querySelectorAll('.archive-grid-ex');

    if(yearTabs.length > 0 && archiveGrids.length > 0) {
        yearTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // 1. 모든 탭에서 active 제거, 클릭한 탭에 active 추가
                yearTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // 2. data-target 속성을 읽어 해당 그리드만 보여주기
                const targetId = tab.getAttribute('data-target');
                
                archiveGrids.forEach(grid => {
                    if (grid.id === targetId) {
                        grid.classList.remove('hidden');
                    } else {
                        grid.classList.add('hidden');
                    }
                });
            });
        });
    }
});

// ==========================================
// SECTION 4 (sub2.html): 유튜브 영상 웹사이트 상에서 바로 재생하기
// ==========================================
function playVideo(containerId, youtubeId) {
    const container = document.getElementById(containerId);
    
    if(container) {
        // 클릭된 썸네일 영역 전체를 유튜브 iframe으로 교체합니다.
        container.innerHTML = `
            <iframe width="100%" height="100%" style="min-height: 440px;" 
                src="https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
            </iframe>
        `;
    }
}