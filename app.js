document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.catalog-card.active').forEach((card) => {
        card.addEventListener('click', () => {
            const { clock } = card.dataset;
            if (clock) {
                window.location.href = `clock${clock}.html`;
            }
        });
    });

    const backBtn = document.getElementById('back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }
});
