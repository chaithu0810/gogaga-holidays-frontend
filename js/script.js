card.innerHTML = `
  <div class="left">
    <strong>${flight.airline}</strong>
    <span>Departure: ${flight.departure}</span>
    <span>Arrival: ${flight.arrival}</span>
  </div>

  <div class="right">${flight.price}</div>
`;