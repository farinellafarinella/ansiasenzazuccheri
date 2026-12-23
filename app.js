// Inserisci i percorsi delle tue tavole, in ordine, al posto dei valori null.
// Esempio: ['assets/capitolo-01/01.jpg', 'assets/capitolo-01/02.jpg']
const pages = Array.from({ length: 58 }, (_, i) => `assets/volume-1/${String(i + 1).padStart(2, '0')}${i === 0 || i === 57 ? '-hq' : ''}.jpg?v=efcd9cbfa3`);
const home = document.querySelector('#home');
const reader = document.querySelector('#reader');
let page = 0;
let saved = null;
try { const value = localStorage.getItem('asz-volume-1-page'); if (value !== null && Number.isInteger(Number(value)) && Number(value) >= 0 && Number(value) < pages.length) saved = Number(value); } catch {}
const resume = document.querySelector('#resume');
resume.hidden = saved === null;
function render() {
  const container = document.querySelector('#page-image');
  container.replaceChildren();
  if (page === 0 || page === pages.length - 1) {
    const source = `assets/volume-1/${String(page + 1).padStart(2, '0')}-originale.pdf?v=efcd9cbfa3`;
    const original = document.createElement('object');
    original.type = 'application/pdf';
    original.data = source + '#toolbar=0&view=FitH';
    original.className = 'original-cover-pdf';
    original.setAttribute('aria-label', page === 0 ? 'Copertina originale' : 'Retro originale');
    const link = document.createElement('a');
    link.href = source; link.target = '_blank'; link.rel = 'noopener';
    link.textContent = 'Apri questa pagina originale ↗';
    original.append(link.cloneNode(true));
    container.append(original, link);
  } else if (pages[page]) {
    const img = document.createElement('img');
    img.src = pages[page]; img.alt = `Capitolo 1, tavola ${page + 1}`;
    container.append(img);
  } else {
    const demo = document.createElement('div'); demo.className = 'placeholder-page';
    demo.innerHTML = `<small>ANTEPRIMA DEL LETTORE</small><strong>Tavola ${page + 1}</strong><p>Qui apparirà la tua tavola. Aggiungi le immagini nella cartella assets e configura i percorsi in app.js.</p><small>ANSIA SENZA ZUCCHERI · CAPITOLO 01</small>`;
    container.append(demo);
  }
  document.querySelector('#page-counter').textContent = `${page + 1} / ${pages.length}`;
  document.querySelector('#prev').disabled = page === 0;
  document.querySelector('#next').disabled = page === pages.length - 1;
  saved = page; resume.hidden = false;
  try { localStorage.setItem('asz-volume-1-page', String(page)); } catch {}
}
function openReader(start) { page = start; home.hidden = true; reader.hidden = false; render(); window.scrollTo(0, 0); document.querySelector('#close-reader').focus(); }
document.querySelector('#open-chapter').onclick = () => openReader(0);
resume.onclick = () => openReader(saved ?? 0);
document.querySelector('#close-reader').onclick = () => { reader.hidden = true; home.hidden = false; document.querySelector('#open-chapter').focus(); };
function move(delta) { if (page + delta >= 0 && page + delta < pages.length) { page += delta; render(); window.scrollTo(0, 0); } }
document.querySelector('#prev').onclick = () => move(-1);
document.querySelector('#next').onclick = () => move(1);
document.addEventListener('keydown', event => { if (!reader.hidden && ['ArrowLeft', 'ArrowRight'].includes(event.key)) { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); } });
document.querySelectorAll('header a').forEach(link => link.addEventListener('click', () => { reader.hidden = true; home.hidden = false; }));
document.querySelector('#year').textContent = new Date().getFullYear();

// URL HTTPS del servizio che riceve le recensioni. Lasciare vuoto finché non è configurato.
const REVIEW_ENDPOINT = 'https://formspree.io/f/xdezwlbe';
const reviewForm = document.querySelector('#review-form');
const reviewStatus = document.querySelector('#review-status');
const sendReview = document.querySelector('#send-review');
if (REVIEW_ENDPOINT.startsWith('https://')) {
  sendReview.disabled = false;
  reviewStatus.textContent = '';
}
reviewForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!REVIEW_ENDPOINT || !reviewForm.reportValidity()) return;
  sendReview.disabled = true;
  reviewStatus.textContent = 'Invio in corso…';
  try {
    const response = await fetch(REVIEW_ENDPOINT, { method: 'POST', body: new FormData(reviewForm), headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Invio non riuscito');
    reviewStatus.textContent = 'Grazie! La tua recensione è stata inviata.';
    reviewForm.reset();
  } catch {
    reviewStatus.textContent = 'Invio non riuscito. Il testo è ancora qui: riprova tra poco.';
  } finally { sendReview.disabled = false; }
});
document.querySelector('#reader-review').addEventListener('click', () => {
  reader.hidden = true;
  home.hidden = false;
});

// Le recensioni vengono selezionate e pubblicate manualmente dall'autore.
const publishedList = document.querySelector('#published-reviews-list');
for (const review of RECENSIONI_PUBBLICATE) {
  if (!review || typeof review.testo !== 'string' || !review.testo.trim() || !Number.isInteger(review.voto) || review.voto < 1 || review.voto > 5) continue;
  const card = document.createElement('article');
  card.className = 'review-card';
  const rating = document.createElement('p');
  rating.className = 'review-stars';
  rating.textContent = '★'.repeat(review.voto) + '☆'.repeat(5 - review.voto);
  rating.setAttribute('aria-label', `${review.voto} stelle su 5`);
  const quote = document.createElement('blockquote');
  quote.textContent = review.testo;
  const author = document.createElement('p');
  author.className = 'review-author';
  author.textContent = typeof review.nome === 'string' && review.nome.trim() ? review.nome.trim() : 'Lettore anonimo';
  card.append(rating, quote, author);
  publishedList.append(card);
}
document.querySelector('#reviews-empty').hidden = publishedList.children.length > 0;

const questionForm = document.querySelector('#question-form');
const questionStatus = document.querySelector('#question-status');
const sendQuestion = document.querySelector('#send-question');
if (REVIEW_ENDPOINT.startsWith('https://')) {
  sendQuestion.disabled = false;
  questionStatus.textContent = '';
}
questionForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!REVIEW_ENDPOINT || !questionForm.reportValidity()) return;
  sendQuestion.disabled = true;
  questionStatus.textContent = 'Invio in corso…';
  try {
    const response = await fetch(REVIEW_ENDPOINT, { method: 'POST', body: new FormData(questionForm), headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Invio non riuscito');
    questionStatus.textContent = 'Grazie! La domanda è stata inviata. Se selezionata, troverai la risposta in questa sezione.';
    questionForm.reset();
  } catch {
    questionStatus.textContent = 'Invio non riuscito. La domanda è ancora qui: riprova tra poco.';
  } finally { sendQuestion.disabled = false; }
});
const questionsList = document.querySelector('#questions-list');
for (const item of DOMANDE_PUBBLICATE) {
  if (!item || typeof item.domanda !== 'string' || !item.domanda.trim() || typeof item.risposta !== 'string' || !item.risposta.trim()) continue;
  const card = document.createElement('article');
  card.className = 'review-card question-card';
  const name = document.createElement('p'); name.className = 'review-author';
  name.textContent = typeof item.nome === 'string' && item.nome.trim() ? item.nome.trim() : 'Lettore anonimo';
  const question = document.createElement('h3'); question.textContent = item.domanda;
  const label = document.createElement('p'); label.className = 'answer-label'; label.textContent = 'La risposta dell’autore';
  const answer = document.createElement('p'); answer.className = 'question-answer'; answer.textContent = item.risposta;
  card.append(name, question, label, answer); questionsList.append(card);
}
document.querySelector('#questions-empty').hidden = questionsList.children.length > 0;
