document.addEventListener('DOMContentLoaded', function () {
    //
    // // Бургер и меню
    // const burger = document.querySelector('.burger');
    // const menu = document.querySelector('.header-menu');
    // const headerContainer = document.querySelector('.header-container');
    // const overlay = document.querySelector('.modal-overlay');
    //
    //
    // if (burger && menu && headerContainer && overlay) {
    //     // Переключение меню
    //     function toggleMenu() {
    //         menu.classList.toggle('open');
    //         headerContainer.classList.toggle('menu-open');
    //         overlay.classList.toggle('active');
    //         burger.classList.toggle('active');
    //     }
    //
    //     // Закрытие при клике на overlay
    //     overlay.addEventListener('click', () => {
    //         menu.classList.remove('open');
    //         headerContainer.classList.remove('menu-open');
    //         overlay.classList.remove('active');
    //         burger.classList.remove('active');
    //         document.querySelector('.success-popup').style.display = 'none';
    //     });
    //
    //     // Закрытие при клике на пункт меню
    //     document.querySelectorAll('.header-menu a').forEach(item => {
    //         item.addEventListener('click', () => {
    //             menu.classList.remove('open');
    //             headerContainer.classList.remove('menu-open');
    //             overlay.classList.remove('active');
    //             burger.classList.remove('active');
    //             document.querySelector('.success-popup').style.display = 'none';
    //         });
    //     });
    //
    //
    //     // Popup
    //     function showPopup() {
    //         const popup = document.querySelector('.success-popup');
    //         popup.style.display = 'flex';
    //     }
    //
    //     // Обработчик закрытия popup
    //     document.querySelector('.close-btn').addEventListener('click', () => {
    //         document.querySelector('.success-popup').style.display = 'none';
    //         modalOverlay.classList.remove('active');
    //
    //     });
    // }
    // burger.addEventListener('click', (e) => {
    //     e.stopPropagation();
    //
    //     // Всегда закрываем попапы
    //     const successPopup = document.querySelector('.success-popup');
    //     if (successPopup) successPopup.style.display = 'none';
    //
    //     if (modal && modal.style.display === 'block') {
    //         modal.style.display = 'none';
    //     }
    //
    //     toggleMenu();
    // });
    //
    //


    const burger = document.querySelector('.burger');
    const menu = document.querySelector('.header-menu');
    const headerContainer = document.querySelector('.header-container');
    const overlay = document.querySelector('.modal-overlay');
    const modal = document.querySelector('.modal-form');

    if (burger && menu && headerContainer && overlay) {
        // Переключение меню
        function toggleMenu() {
            const isMenuOpen = menu.classList.contains('open');

            if (isMenuOpen) {
                // Закрываем меню
                menu.classList.remove('open');
                headerContainer.classList.remove('menu-open');
                burger.classList.remove('active');
                // Убираем оверлей только если НЕ открыта модальная форма
                if (modal.style.display !== 'block') {
                    overlay.classList.remove('active');
                }
            } else {
                // Открываем меню
                menu.classList.add('open');
                headerContainer.classList.add('menu-open');
                burger.classList.add('active');
                overlay.classList.add('active'); // ← гарантируем добавление
            }
        }

        // Закрытие при клике на overlay
        overlay.addEventListener('click', () => {
            menu.classList.remove('open');
            headerContainer.classList.remove('menu-open');
            overlay.classList.remove('active');
            burger.classList.remove('active');

            const successPopup = document.querySelector('.success-popup');
            if (successPopup) successPopup.style.display = 'none';

            if (modal) modal.style.display = 'none';
        });

        // Закрытие при клике на пункт меню
        document.querySelectorAll('.header-menu a').forEach(item => {
            item.addEventListener('click', () => {
                menu.classList.remove('open');
                headerContainer.classList.remove('menu-open');
                overlay.classList.remove('active');
                burger.classList.remove('active');

                const successPopup = document.querySelector('.success-popup');
                if (successPopup) successPopup.style.display = 'none';
            });
        });

        // Popup
        function showPopup() {
            const popup = document.querySelector('.success-popup');
            if (popup) popup.style.display = 'flex';
        }

        // Обработчик закрытия popup
        const closeBtn = document.querySelector('.close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                const successPopup = document.querySelector('.success-popup');
                if (successPopup) successPopup.style.display = 'none';
                // Убираем оверлей только если НЕ открыто бургер-меню
                if (!menu.classList.contains('open')) {
                    overlay.classList.remove('active');
                }
            });

        }
    }

    // Обработчик клика на бургер
    if (burger) {
        burger.addEventListener('click', (e) => {
            e.stopPropagation();

            // Закрываем попапы
            const successPopup = document.querySelector('.success-popup');
            if (successPopup) successPopup.style.display = 'none';

            // Закрываем модальное окно, если открыто
            if (modal && modal.style.display === 'block') {
                modal.style.display = 'none';
            }

            toggleMenu();
        });
    }


    // Кнопка header-action
    const openBtn = document.querySelector('.header-action a');
    if (openBtn && modal && overlay) {
        openBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'block';
            overlay.classList.add('active');
            menu.classList.remove('open');
            headerContainer.classList.remove('menu-open');
            burger.classList.remove('active');
            document.querySelector('.success-popup').style.display = 'none';
        });
    }


    // Кнопка header-action-none
    const openBtns = document.querySelector('.header-action-none a');
    if (openBtns && modal && overlay) {
        openBtns.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'block';
            overlay.classList.add('active');
            menu.classList.remove('open');
            headerContainer.classList.remove('menu-open');
            burger.classList.remove('active');
        });
    }


    // Кнопка record-action
    const openBtnRec = document.querySelector('.record-action a');
    if (openBtnRec && modal && overlay) {
        openBtnRec.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'block';
            overlay.classList.add('active');
        });
    }


    // Закрытие модального окна по крестику
    document.querySelector('.close')?.addEventListener('click', () => {
        modal.style.display = 'none';
        if (!menu.classList.contains('open')) {
            overlay.classList.remove('active'); // ✅ Убираем только если меню закрыто
        }
    });

    window.addEventListener('click', (event) => {
        if (event.target === overlay || event.target === modal) {
            modal.style.display = 'none';
            if (!menu.classList.contains('open')) {
                overlay.classList.remove('active');
            }
        }
    });



    //маска телефона
    $('.phone-input').mask('+7(999)999-99-99');


    // Форма отправки
    const form = document.querySelector('.registration-form');
    const contactTypeSelect = document.querySelector('.contact-type');
    const phoneField = document.querySelector('.phone-field');
    const emailField = document.querySelector('.email-field');

    // Скрыть/показать поля связи
    contactTypeSelect.addEventListener('change', () => {
        if (contactTypeSelect.value === 'phone') {
            phoneField.style.display = 'block';
            emailField.style.display = 'none';
        } else if (contactTypeSelect.value === 'email') {
            emailField.style.display = 'block';
            phoneField.style.display = 'none';
        } else {
            phoneField.style.display = 'none';
            emailField.style.display = 'none';
        }
    });


    // Валидация формы
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        validateForm();
    });

    function validateForm() {
        let isValid = true;

        // Валидация "Что вас интересует?"
        const interestSelect = document.querySelector('.interest-select');
        const interestError = interestSelect.closest('.form-group').querySelector('.error-message');

        if (!interestSelect.value) {
            interestError.textContent = 'Выберите, что вас интересует';
            interestError.style.display = 'block';
            interestSelect.classList.add('invalid');
            isValid = false;
        } else {
            interestError.style.display = 'none';
            interestSelect.classList.remove('invalid');
        }

        // Валидация типа связи
        const contactTypeSelect = document.querySelector('.contact-type');
        const contactTypeError = contactTypeSelect.closest('.form-group').querySelector('.error-message');
        if (!contactTypeSelect.value) {
            contactTypeError.textContent = 'Выберите способ связи';
            contactTypeError.style.display = 'block';
            contactTypeSelect.classList.add('invalid');
            isValid = false;
        } else {
            contactTypeError.style.display = 'none';
            contactTypeSelect.classList.remove('invalid');
        }

        // Валидация имени
        const nameInput = document.querySelector('.name-input');
        const nameError = nameInput.closest('.form-group').querySelector('.error-message');
        if (!/^[А-Яа-яЁё\s-]+$/.test(nameInput.value)) {
            nameError.textContent = 'Имя должно содержать только русские буквы';
            nameError.style.display = 'block';
            nameInput.classList.add('invalid');
            isValid = false;
        } else {
            nameError.style.display = 'none';
            nameInput.classList.remove('invalid');
        }

        // Валидация телефона/Email
        const contactType = contactTypeSelect.value;
        if (contactType === 'phone') {
            const phoneInput = document.querySelector('.phone-input');
            const phoneError = phoneInput.closest('.form-group').querySelector('.error-message');
            if (!phoneInput.value.trim()) {
                phoneError.textContent = 'Введите телефон';
                phoneError.style.display = 'block';
                phoneInput.classList.add('invalid');
                isValid = false;
            } else {
                phoneError.style.display = 'none';
                phoneInput.classList.remove('invalid');
            }
        } else if (contactType === 'email') {
            const emailInput = document.querySelector('.email-input');
            const emailError = emailInput.closest('.form-group').querySelector('.error-message');
            if (!/^\S+@\S+\.\S+$/.test(emailInput.value)) {
                emailError.textContent = 'Неверный формат email';
                emailError.style.display = 'block';
                emailInput.classList.add('invalid');
                isValid = false;
            } else {
                emailError.style.display = 'none';
                emailInput.classList.remove('invalid');
            }
        }

        if (isValid) {
            sendRequest();
        }
    }

    function sendRequest() {
        const formData = new FormData(form);
        const loader = document.querySelector('.lds-facebook-wrap');

        // Показываем loader
        loader.style.display = 'flex';

        fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(Object.fromEntries(formData))
        })
            .then(response => response.json())
            .then(data => {
                loader.style.display = 'none';
                modal.style.display = 'none';
                showPopup();
                form.reset();
                // Скрыть поля телефона и email
                phoneField.style.display = 'none';
                emailField.style.display = 'none';
            })

            .catch(error => {
                // Скрываем лоадер при ошибке
                loader.style.display = 'none';
                console.error('Ошибка:', error);
            });
    }


    // Функция для сброса ошибок
    function resetError(element) {
        element.classList.remove('invalid');
        const errorDiv = element.closest('.form-group').querySelector('.error-message');
        if (errorDiv) errorDiv.style.display = 'none';
    }

    // Обработчики для автоматического сброса ошибок при вводе
    document.querySelector('.name-input').addEventListener('input', () => resetError(document.querySelector('.name-input')));
    document.querySelector('.contact-type').addEventListener('change', () => resetError(document.querySelector('.contact-type')));

    // Для телефона и email (если они показываются динамически)
    document.querySelector('.contact-type').addEventListener('change', () => {
        const phoneInput = document.querySelector('.phone-input');
        const emailInput = document.querySelector('.email-input');

        if (phoneInput) phoneInput.addEventListener('input', () => resetError(phoneInput));
        if (emailInput) emailInput.addEventListener('input', () => resetError(emailInput));
    });

    // При изменении select уберем ошибку
    document.querySelector('.interest-select').addEventListener('change', () => {
        const interestError = document.querySelector('.interest-select').closest('.form-group').querySelector('.error-message');
        const interestSelect = document.querySelector('.interest-select');

        if (interestSelect.value) {
            interestSelect.classList.remove('invalid');
            interestError.style.display = 'none';
        }
    });


    //кнопка наверх
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    const scrollThreshold = 300; // Пиксели, после которых показываем кнопку


    // Плавный скролл наверх
    scrollToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Показываем/скрываем кнопку при скролле
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > scrollThreshold) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    // Проверяем позицию при загрузке
    if (window.pageYOffset > scrollThreshold) {
        scrollToTopBtn.classList.add('show');
    }

    document.querySelector('.marquee').innerHTML += document.querySelector('.marquee').innerHTML;

    //плавная прокрутка ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({behavior: 'smooth'});
        });
    });

    // wow.js
    new WOW({
        animateClass: 'animate__animated',
        offset: 0,
        mobile: true,
        live: true
    }).init();

});