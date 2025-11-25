// Salin link GitHub ke clipboard
document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copy-btn');
  const githubLink = document.getElementById('github-link');

  copyBtn.addEventListener('click', async (e) => {
    const url = githubLink.href;
    try {
      await navigator.clipboard.writeText(url);
      copyBtn.textContent = 'Tersalin ✓';
      setTimeout(()=> copyBtn.textContent = 'Salin', 1800);
    } catch (err) {
      // fallback: select text
      const tmp = document.createElement('textarea');
      tmp.value = url;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
      copyBtn.textContent = 'Tersalin ✓';
      setTimeout(()=> copyBtn.textContent = 'Salin', 1800);
    }
  });
});
