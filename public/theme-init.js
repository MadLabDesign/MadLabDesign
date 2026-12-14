// Runs before the page paints so a saved "day" choice never flashes dark.
try {
  if (localStorage.getItem('madlab-theme') === 'day') {
    document.documentElement.setAttribute('data-theme', 'day');
  }
} catch (e) {}
