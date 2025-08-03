$(document).ready(() => {
    $('.competitions-magnific').magnificPopup({
        type: 'image',
        closeOnContentClick: true,
        gallery: {
            enabled: true
        }
    });

    // Удаляем лишние пробелы
    const titleElement = document.querySelector('.competitions-description-title');
    if (!titleElement) return;
    if (window.innerWidth <= 480) {
        let nbspCount = 0;

        titleElement.innerHTML = titleElement.innerHTML.replace(/&nbsp;/g, function () {
            nbspCount++;
            return nbspCount <= 10 ? '' : '&nbsp;';
        });
    }

});