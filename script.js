/**
 * CollabCreate Executive Terminal - Interactive Scripts
 */

function copyPageUrl() {
  const urlToCopy = window.location.href;
  const copyTextSpan = document.getElementById('copy-text');
  const copyBtn = document.getElementById('copy-btn');

  navigator.clipboard.writeText(urlToCopy).then(() => {
    if (copyTextSpan) {
      const originalText = copyTextSpan.innerText;
      copyTextSpan.innerText = 'Link Copied to Clipboard!';
      copyBtn.classList.add('bg-white/20', 'border-white/40', 'text-white');

      setTimeout(() => {
        copyTextSpan.innerText = originalText;
        copyBtn.classList.remove('bg-white/20', 'border-white/40', 'text-white');
      }, 2500);
    }
  }).catch((err) => {
    console.error('Could not copy link: ', err);
    // Fallback if clipboard API is blocked in some webviews
    const tempInput = document.createElement('input');
    tempInput.value = urlToCopy;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);

    if (copyTextSpan) {
      copyTextSpan.innerText = 'Link Copied!';
      setTimeout(() => {
        copyTextSpan.innerText = 'Share Terminal Link';
      }, 2500);
    }
  });
}
