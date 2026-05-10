document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('infoModal');
    const modalContent = modal.querySelector('.modal-content');
    const titleElem = document.getElementById('modalTitle');
    const descElem = document.getElementById('modalDescription');

    document.querySelectorAll('.res-icons img').forEach(img => {
        img.addEventListener('mouseenter', function(e) {
            const fileName = this.src.split('/').pop();
            const data = iconData[fileName];
            if (data) {
                titleElem.innerText = data.title;
                descElem.innerText = data.desc;
                modal.style.display = "block";
            }
        });

        img.addEventListener('mousemove', (e) => {
            let x = e.pageX + 15;
            let y = e.pageY + 15;
            if (x + 260 > window.innerWidth) x = e.pageX - 280;
            modalContent.style.left = x + "px";
            modalContent.style.top = y + "px";
        });

        img.addEventListener('mouseleave', () => {
            modal.style.display = "none";
        });
    });
});