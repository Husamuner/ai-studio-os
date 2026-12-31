
const app = document.querySelector('#app');

const state = {
  topic: 'Athena',
  episode: '1',
  length: '15'
};

const icon = (name) => ({
  spark: '✦',
  book: '▤',
  people: '◎',
  film: '▣',
  audio: '♫',
  globe: '◉',
  shield: '⬡',
  settings: '⚙'
}[name] || '•');

function render() {
  app.innerHTML = `
    <div class="shell">
      <header class="topbar">
        <div class="brand">
          <div class="brandmark">✦</div>
          <div>
            <b>AI STUDIO OS</b>
            <small>CREATIVE PRODUCTION HUB</small>
          </div>
        </div>
        <div class="status"><span class="pulse"></span> Sistem hazır</div>
      </header>

      <main>
        <section class="hero">
          <div class="eyebrow">YAPAY ZEKÂ PRODÜKSİYON STÜDYOSU</div>
          <h1>Bir fikir ver.<br><em>Stüdyo gerisini yönetsin.</em></h1>
          <p>Üç hikâye alternatifi hazırlanır, jüri değerlendirir ve yalnızca kazanan senaryo prodüksiyona geçer.</p>
        </section>

        <section class="panel command">
          <div class="section-head">
            <div>
              <span class="kicker">01 / PROJE OLUŞTUR</span>
              <h2>Yeni bölüm</h2>
            </div>
            <span class="pill">Tek prodüksiyon modu</span>
          </div>

          <label for="topic">Konu veya karakter</label>
          <input id="topic" value="${escapeHtml(state.topic)}"
            placeholder="Örn. Athena, Kral Arthur, Antik Roma..." />

          <div class="fields">
            <div>
              <label for="episode">Bölüm</label>
              <input id="episode" type="number" min="1"
                value="${state.episode}">
            </div>
            <div>
              <label for="length">Hedef süre (dakika)</label>
              <select id="length">
                <option ${state.length === '15' ? 'selected' : ''}>15</option>
                <option ${state.length === '10' ? 'selected' : ''}>10</option>
                <option ${state.length === '5' ? 'selected' : ''}>5</option>
              </select>
            </div>
          </div>

          <button id="start" class="primary">✦ Üç senaryo üret</button>
          <p class="micro" id="status-message">
            Gemini bağlantısı hazır olduğunda gerçek senaryolar üretilecek.
          </p>
        </section>

        <section class="panel hidden" id="ai-result">
          <div class="section-head">
            <div>
              <span class="kicker">GERÇEK AI SONUCU</span>
              <h2>Senaryo ve jüri raporu</h2>
            </div>
            <span class="pill green">Gemini</span>
          </div>
          <pre id="result-text" style="white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;line-height:1.65"></pre>
        </section>

        <section class="workflow">
          <div class="section-head">
            <div>
              <span class="kicker">02 / OTOMATİK İŞ AKIŞI</span>
              <h2>Yapım ekipleri</h2>
            </div>
            <span class="muted">Sıralı görev devri</span>
          </div>
          <div class="team-grid">
            ${team('book','Araştırma & senaryo','Kaynakları inceler, 3 farklı hikâye taslağı üretir.')}
            ${team('people','AI jüri heyeti','Hikâye, özgünlük, görsellik ve izleyici ilgisini puanlar.')}
            ${team('film','Görsel & video','Kazanan senaryoyu sahnelere ve çekim planına dönüştürür.')}
            ${team('audio','Ses & müzik','Anlatım, efekt ve müzik üretimini planlar.')}
            ${team('globe','Dublaj & altyazı','Seçilen dillerde seslendirme ve altyazı hazırlar.')}
            ${team('shield','Kalite kontrol','Tutarlılık, ses, altyazı ve hak/lisans kontrolü yapar.')}
          </div>
        </section>

        <section class="panel jury">
          <div class="section-head">
            <div>
              <span class="kicker">03 / SENARYO JÜRİSİ</span>
              <h2>Üç aday, tek kazanan</h2>
            </div>
            <span class="pill violet">Kota koruma</span>
          </div>
          <div class="candidates">
            ${candidate('A','Senaryo A','Gemini değerlendirmesi bekleniyor.','—')}
            ${candidate('B','Senaryo B','Gemini değerlendirmesi bekleniyor.','—')}
            ${candidate('C','Senaryo C','Gemini değerlendirmesi bekleniyor.','—')}
          </div>
          <div class="jury-note">
            <span>✦</span>
            <div>
              <b>Önce metin, sonra prodüksiyon.</b>
              <small>Jüri değerlendirmesi tamamlanmadan video, görsel veya ses kotası kullanılmaz.</small>
            </div>
          </div>
        </section>

        <section class="panel quota">
          <div class="section-head">
            <div>
              <span class="kicker">04 / KAYNAK YÖNETİMİ</span>
              <h2>Servis kotaları</h2>
            </div>
            <span class="pill green">Öncelik: ücretsiz</span>
          </div>
          <div class="quota-row"><span>Metin / senaryo</span><b>Gemini bağlantısı</b></div>
          <div class="quota-row"><span>Görsel üretimi</span><b>Henüz bağlanmadı</b></div>
          <div class="quota-row"><span>Video üretimi</span><b>Henüz bağlanmadı</b></div>
          <div class="quota-row"><span>Ses / dublaj</span><b>Henüz bağlanmadı</b></div>
          <p class="micro">Üretim servisleri bağlandıkça gerçek kota takibi eklenecek.</p>
        </section>

        <footer>AI STUDIO OS <span>·</span> İlk çalışan AI bağlantısı</footer>
      </main>
    </div>
  `;

  document.querySelector('#start').addEventListener('click', generate);
}

async function generate() {
  const btn = document.querySelector('#start');
  const status = document.querySelector('#status-message');
  const resultBox = document.querySelector('#ai-result');
  const resultText = document.querySelector('#result-text');

  state.topic = document.querySelector('#topic').value.trim();
  state.episode = document.querySelector('#episode').value || '1';
  state.length = document.querySelector('#length').value;

  if (!state.topic) {
    status.textContent = 'Lütfen bir konu veya karakter yaz.';
    return;
  }

  btn.disabled = true;
  btn.textContent = '✦ Senaryolar hazırlanıyor...';
  status.textContent = 'Gemini araştırıyor ve üç senaryoyu değerlendiriyor...';
  resultBox.classList.add('hidden');

  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        topic: state.topic,
        episode: state.episode,
        length: state.length
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Sunucu isteği başarısız oldu.');
    }

    if (!data.result) {
      throw new Error('Yapay zekâdan boş yanıt geldi.');
    }

    resultText.textContent = data.result;
    resultBox.classList.remove('hidden');
    status.textContent = 'Üç senaryo ve jüri değerlendirmesi tamamlandı.';
    btn.textContent = '✦ Yeniden üret';

  } catch (error) {
    status.textContent = 'Hata: ' + error.message;
    btn.textContent = 'Tekrar dene';
  } finally {
    btn.disabled = false;
  }
}

function team(key, title, desc) {
  return `
    <article class="team">
      <div class="team-icon">${icon(key)}</div>
      <div><b>${title}</b><p>${desc}</p></div>
      <span class="tag">Bekliyor</span>
    </article>
  `;
}

function candidate(letter, title, desc, score) {
  return `
    <article class="candidate">
      <div class="letter">${letter}</div>
      <div class="candidate-copy"><b>${title}</b><p>${desc}</p></div>
      <span class="score">${score}</span>
    </article>
  `;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

render();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
