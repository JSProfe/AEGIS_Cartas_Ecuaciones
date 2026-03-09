const cards = document.querySelectorAll('.card');
const dropZones = document.querySelectorAll('.drop-zone');

cards.forEach((card) => {
  card.addEventListener('dragstart', (event) => {
    card.classList.add('dragging');
    event.dataTransfer.setData('text/plain', card.textContent.trim());
    event.dataTransfer.effectAllowed = 'move';
    // Guardamos el nodo a mover.
    window.__draggedCard = card;
  });

  card.addEventListener('dragend', () => {
    card.classList.remove('dragging');
  });
});

dropZones.forEach((zone) => {
  zone.addEventListener('dragover', (event) => {
    event.preventDefault();
    zone.classList.add('drag-over');
  });

  zone.addEventListener('dragleave', () => {
    zone.classList.remove('drag-over');
  });

  zone.addEventListener('drop', (event) => {
    event.preventDefault();
    zone.classList.remove('drag-over');

    const draggedCard = window.__draggedCard;
    if (!draggedCard) {
      return;
    }

    const limit = Number(zone.dataset.limit || 0);
    const existingCards = zone.querySelectorAll('.card').length;

    if (limit > 0 && existingCards >= limit) {
      alert(`Este espacio admite máximo ${limit} carta(s).`);
      return;
    }

    const hint = zone.querySelector('.hint');
    if (hint) {
      hint.remove();
    }

    zone.appendChild(draggedCard);
  });
});
