// script.js - main behavior for hybrid CV
(function(){
  // Elements
  const colorPicker = document.getElementById('colorPicker');
  const themeToggle = document.getElementById('themeToggle');
  const downloadPdf = document.getElementById('downloadPdf');
  const downloadDocx = document.getElementById('downloadDocx');
  const shareBtn = document.getElementById('shareBtn');
  const toast = document.getElementById('toast');
  const photoInput = document.getElementById('photoInput');
  const photoPreview = document.getElementById('photoPreview');
  const removePhoto = document.getElementById('removePhoto');
  const cvRoot = document.getElementById('cvRoot');

  // Set default accent color
  colorPicker.value = '#ea580c';
  colorPicker.addEventListener('input', e => {
    document.documentElement.style.setProperty('--accent', e.target.value);
  });

  // Theme toggle (dark-first)
  if(!document.documentElement.classList.contains('light')) {
    themeToggle.textContent = 'Light';
  } else {
    themeToggle.textContent = 'Dark';
  }
  themeToggle.addEventListener('click', () => {
    const isLight = document.documentElement.classList.toggle('light');
    themeToggle.textContent = isLight ? 'Dark' : 'Light';
  });

  // Photo upload preview
  photoInput.addEventListener('change', e => {
    const f = e.target.files && e.target.files[0];
    if(!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      photoPreview.src = reader.result;
      photoPreview.style.display = 'block';
      removePhoto.style.display = 'inline-block';
    };
    reader.readAsDataURL(f);
  });
  removePhoto.addEventListener('click', () => {
    photoPreview.src = 'assets/default-profile.svg';
    removePhoto.style.display = 'none';
    photoInput.value = '';
  });

  // PDF generation using html2pdf
  async function genPdf() {
    const element = cvRoot;
    const opt = {
      margin: [8,8,8,8],
      filename: 'Tajuddin-Syed-CV.pdf',
      image: { type: 'jpeg', quality: 1 },
      html2canvas: { scale: 3, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    downloadPdf.textContent = 'Preparing PDF...';
    downloadPdf.disabled = true;
    try {
      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error('PDF error', err);
      alert('PDF generation failed. Try reloading and try again.');
    } finally {
      downloadPdf.disabled = false;
      downloadPdf.textContent = 'Download PDF';
    }
  }
  downloadPdf.addEventListener('click', genPdf);

  // DOCX generation using html-docx-js
  function genDocx() {
    const clone = cvRoot.cloneNode(true);
    // remove interactive nodes
    clone.querySelectorAll('input,button').forEach(n => n.remove());
    const content = '<!DOCTYPE html><html><head><meta charset="utf-8"></head><body>'+ clone.innerHTML +'</body></html>';
    try {
      const blob = htmlDocx.asBlob(content);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'Tajuddin-Syed-CV.docx';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error('DOCX error', err);
      alert('DOCX export failed.');
    }
  }
  downloadDocx.addEventListener('click', genDocx);

  // Share / Copy fallback
  shareBtn.addEventListener('click', async () => {
    const shareData = { title: 'Tajuddin Syed — CV', text: 'View my CV', url: location.href };
    if(navigator.share) {
      try { await navigator.share(shareData); } catch(_) {}
    } else if(navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(location.href);
        toast.style.display = 'block';
        setTimeout(()=> toast.style.display='none',2000);
      } catch(err) {
        alert('Copy failed. URL: ' + location.href);
      }
    } else {
      alert('Share not available. URL: ' + location.href);
    }
  });

  // keyboard shortcuts (optional)
  document.addEventListener('keydown', (e) => {
    if(['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) return;
    if(e.key === 'p') genPdf();
    if(e.key === 'd') genDocx();
    if(e.key === 's') shareBtn.click();
  });

})();
