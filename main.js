const ctx = document.getElementById('watchChart').getContext('2d');
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [{
      label: 'Movies Watched',
      data: [5, 2, 2, 3, 4, 6, 10],
      backgroundColor: 'rgba(255, 99, 132, 0.8)'
    }]
  },
  options: {
    scales: {
      y: { beginAtZero: true }
    }
  }
});

    

