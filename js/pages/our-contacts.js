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
        const map = L.map(mapId).setView([lat, lng], 16);

        // Добавляем тайлы OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        // Добавляем маркер
        L.marker([lat, lng])
            .bindPopup(name)
            .addTo(map);
    });


});