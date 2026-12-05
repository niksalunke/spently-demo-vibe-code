// main.js — students will add JavaScript here as features are built

// Video modal — vanilla JS, no dependencies
(function () {
    const openBtn = document.getElementById('open-video-modal');
    const closeBtn = document.getElementById('close-video-modal');
    const modal = document.getElementById('video-modal');
    const iframe = document.getElementById('video-iframe');
    const src = iframe.src;

    if (!openBtn || !closeBtn || !modal || !iframe) return;

    function openModal() {
        modal.style.display = 'flex';
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        // Stop the video by resetting the iframe src
        iframe.src = '';
        iframe.src = src;
    }

    openBtn.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
    });

    closeBtn.addEventListener('click', closeModal);

    // Click outside the modal content (on the backdrop) closes it
    modal.addEventListener('click', function (e) {
        if (e.target === modal || e.target.classList.contains('video-modal-backdrop')) {
            closeModal();
        }
    });
})();
