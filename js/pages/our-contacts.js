document.addEventListener('DOMContentLoaded', function () {
    const mapBlocks = document.querySelectorAll('.maps-block');

    mapBlocks.forEach(block => {
        const mapContainer = block.querySelector('.map');
        if (!mapContainer) return;

        const mapId = mapContainer.id;
        const coordsData = block.getAttribute('data-coords');
        const name = block.getAttribute('data-name');

        if (!coordsData || !name) return;

        const [lat, lng] = coordsData.split(',').map(Number);

        // Инициализируем карту
        const map = L.map(mapId);

        // Добавляем тайлы OpenStreetMap
        L.tileLayer('https://core-renderer-tiles.maps.yandex.net/tiles?l=map&x={x}&y={y}&z={z}&scale=1&lang=ru_RU', {
            attribution: '<a http="https://yandex.ru" target="_blank">Yandex</a>'
        }).addTo(map);

        map.options.crs = L.CRS.EPSG3395;
        map.setView([lat, lng], 16)

        // Добавляем маркер
        L.marker([lat, lng])
            .bindPopup(name)
            .addTo(map);
    });


});