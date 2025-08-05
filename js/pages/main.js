$(document).ready(() => {

    //табы 4 причины заняться фехтованием
    const tabTitles = document.querySelectorAll('.reasons-block-heading-title');
    const tabContents = document.querySelectorAll('.reasons-block');

    function resetActive() {
        tabTitles.forEach(title => {
            title.classList.remove('active');
            title.querySelector('.reasons-block-heading-image').classList.remove('active');
        });
        tabContents.forEach(content => content.classList.remove('active'));
    }

    tabTitles.forEach((title, index) => {
        title.addEventListener('click', () => {
            resetActive();
            title.classList.add('active');
            title.querySelector('.reasons-block-heading-image').classList.add('active');
            tabContents[index].classList.add('active');
        });
    });


    // слайдер
    $('.format-blocks').slick({
        responsive: [
            {
                breakpoint: 9999,
                settings: "unslick",
            },
            {
                breakpoint: 1440,
                settings: {
                    infinite: true,
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    variableWidth: true,
                }
            },
            {
                breakpoint: 374,
                settings: {
                    infinite: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    variableWidth: true,
                }
            },
        ]
    });

    $('.coaches-slick').slick({
        infinite: true,
        slidesToShow: 2,
        slidesToScroll: 1,
        variableWidth: true,
        responsive: [
            {
                breakpoint: 374,
                settings: {
                    infinite: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    variableWidth: true,
                }
            },
        ]
    });

    $('.training-box').slick({
        responsive: [
            {
                breakpoint: 9999,
                settings: "unslick",
            },
            {
                breakpoint: 1023,
                settings: {
                    infinite: true,
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    variableWidth: true,
                }
            },
            {
                breakpoint: 374,
                settings: {
                    infinite: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    variableWidth: true,
                }
            },
        ]
    });

    $('.reviews-info').slick({
        infinite: true,
        slidesToShow: 2,
        slidesToScroll: 1,
        variableWidth: true,
        dots: true,
        responsive: [
            {
                breakpoint: 374,
                settings: {
                    infinite: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    variableWidth: true,
                }
            },
        ]
    });


    // Magnific Popup
        $('.coach-plus').magnificPopup({
            type: 'image',
            closeOnContentClick: true,
            closeBtnInside: true,
            mainClass: 'mfp-with-zoom'
        });



    //Magnific Popup отзывы
    $('.open-magnific').off('click');

    // Свой обработчик клика
    $('body').on('click', '.open-magnific', function (e) {
        e.preventDefault();

        // Получаем ID отзыва
        const reviewId = $(this).attr('href');


        // Клонируем весь отзыв
        const reviewContent = $(reviewId).html();
        $('.review-popup').html(reviewContent);


        // Принудительно показываем контент
        $('.review-popup').show().css({
            'display': 'flex',
            'opacity': 1,
            'position': 'relative',
            'flex-direction': 'column'
        });


        $.magnificPopup.open({
            items: {
                src: '.review-popup',
                type: 'inline'
            },
            mainClass: 'mfp-fade',
            closeOnBgClick: true,
            closeBtnInside: false,
            showCloseBtn: false,
            callbacks: {
                open: function () {
                    const svgClose = `
                <button class="custom-close" style="position: absolute; top: 15px; right: 15px; z-index: 9999; background: none; border: none; cursor: pointer;">
                    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.14661 47.9591L47.9573 2.14838M48.1986 48.2004L1.90537 1.90713" stroke="white" stroke-width="4"/>
                    </svg>
                </button>`;

                    $('.mfp-content').append(svgClose);

                    $('.custom-close').on('click', function () {
                        $.magnificPopup.close();
                    });
                },
                close: function () {
                    // Удаляет кнопку после закрытия
                    $('.custom-close').remove();
                }
            }
        });
    });


    //аккордеон
    $(function () {
        $("#accordion").accordion({
            collapsible: true,
            active: false,
            heightStyle: "content",
            animate: 200,
            icons: false,
            header: "> h3.accordion-header"
        });

        // Обновляем стрелки при активации
        $("#accordion").on("accordionactivate", function (event, ui) {
            $('.arrow-icon').removeClass('active');
            if (ui.newHeader.length) {
                ui.newHeader.find('.arrow-icon').addClass('active');
            }
        });

        $('.accordion-header').click(function () {
            // Закрываем все открытые аккордеоны
            if (!$(this).hasClass('active')) {
                $('.accordion-header').removeClass('active');
                $('.accordion-content').removeClass('active');
            }
            $(this).toggleClass('active');
            $(this).next('.accordion-content').toggleClass('active');
            const $arrow = $(this).find('.arrow-icon');
            $arrow.toggleClass('active'); // Добавляем/убираем класс active
        });

    });

    document.querySelector('.marquee').innerHTML += document.querySelector('.marquee').innerHTML;

    //Инициализация карты
    const map = L.map('map');

    // Добавьте слой OpenStreetMap
    // L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    //     attribution: '&copy; OpenStreetMap contributors'
    // }).addTo(map);

    L.tileLayer('https://core-renderer-tiles.maps.yandex.net/tiles?l=map&x={x}&y={y}&z={z}&scale=1&lang=ru_RU', {
        attribution: '<a http="https://yandex.ru" target="_blank">Yandex</a>'
    }).addTo(map);

    map.options.crs = L.CRS.EPSG3395;
    map.setView([55.755826, 37.617300 - 0.03 + 0.001], 12)

    function updateZoom() {
        const newZoom = window.innerWidth <= 620 ? 11 : 12;
        map.setZoom(newZoom);
    }

    window.addEventListener('resize', () => {
        setTimeout(updateZoom, 300);
        map.invalidateSize();
    });


    // Массив маркеров
    const markers = [];

    // Создаем маркеры и привязываем popup
    document.querySelectorAll('.location-item').forEach(item => {
        const [lat, lng] = item.dataset.coords.split(',').map(Number);
        const marker = L.marker([lat, lng]).addTo(map);

        // Привязываем popup с текстом из data-name
        marker.bindPopup(item.dataset.name);

        // Сохраняем маркер в элементе для доступа
        item.marker = marker;
        markers.push(marker);
    });

    // Обработчик клика по элементам списка
    document.querySelectorAll('.location-item').forEach(item => {
        item.addEventListener('click', () => {
            // Сбрасываем активный класс
            document.querySelectorAll('.location-item').forEach(i => i.classList.remove('active'));

            // Выделяем текущий элемент
            item.classList.add('active');

            // Получаем координаты
            const [lat, lng] = item.dataset.coords.split(',');

            // Центрируем карту
            map.setView([lat, lng], 16);

        });
    });

});


