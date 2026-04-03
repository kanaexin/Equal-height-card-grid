document.addEventListener('DOMContentLoaded', () => {
  const gridContainer = document.getElementById('event-grid');

  // Fetch the JSON file
  fetch('events.json')
    .then(response => response.json())
    .then(events => {
      gridContainer.innerHTML = '';
      events.forEach(event => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4 col-12';
        col.setAttribute('role', 'listitem');
        col.innerHTML = `
          <div class="h100 noborder bg-grey p-3 br-20 d-flex flex-column">
              <h2 class="text-gold h3 mb-2">${event.title}</h2>
              <p class="m-0 mb-1">
                <span class="visually-hidden">Date: </span>
                <time datetime="${event.dateIso}">${event.date}</time>
              </p>
              <p>${event.summary}</p>
              <a href="${event.link}" class="anu-btn mt-auto align-self-start" aria-label="Learn more about ${event.title}">View more</a>
          </div>
        `;
        // Append to the grid
        gridContainer.appendChild(col);
      });
    })
    .catch(error => {
      gridContainer.innerHTML = `<div class="msg-error">Error loading events.</div>`;
      console.error('Error fetching events:', error);
    });
});