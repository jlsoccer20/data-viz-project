// Get the canvas element
const ctx = document.getElementById('myChart');

// Create a colorful bar chart
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
    datasets: [{
      label: 'Votes',
      data: [12, 19, 3, 5, 2, 3],
      backgroundColor: [
        '#ef4444', // red
        '#3b82f6', // blue
        '#facc15', // yellow
        '#22c55e', // green
        '#a855f7', // purple
        '#fb923c'  // orange
      ],
      borderRadius: 6
    }]
  },
  options: {
    plugins: {
      title: {
        display: true,
        text: 'Favorite Colors Vote Results',
        font: {
          size: 20,
          weight: 'bold'
        }
      },
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});
