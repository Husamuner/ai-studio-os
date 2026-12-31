

const app = document.querySelector('#app');
const state = { topic: 'Athena', episode: '1', length: '15', status: 'Hazır', selected: 'none' };

const icon = (name) => ({
  spark: '✦', book: '▤', people: '◎', film: '▣', audio: '♫', globe: '◉', shield: '⬡', settings: '⚙'
}[name] || '•');

function render() {
  app.innerHTML = `
    <div class="shell">
      <header class="topbar">
        <div class="brand"><div class="brandmark">✦</div><div><b>AI STUDIO OS</b><small>CREATIVE PRODUCTION HUB</small></div></div>
        <div class="status"><span class="pulse"></span> Sistem hazır</div>
      </header>
      <main>
        <section class="hero">
          <div class="eyebrow">YAPAY ZEKÂ PRODÜKSİYON STÜDYOSU</div>
          <h1>Bir fikir ver.<br><em>Stüdyo gerisini yönetsin.</em></h1>
          <p>Üç hikâye alternatifi hazırlanır, uzman AI jüri değerlendirir ve yalnızca kazanan senaryo prodüksiyona geçer.</p>
        </section>

        <section class="panel command">
          <div class="section-head"><div><span class="kicker">01 / PROJE OLUŞTUR</span><h2>Yeni bölüm</h2></div><span class="pill">Tek prodüksiyon modu</span></div>
          <label for="topic">Konu veya karakter</label>
          <input id="topic" value="${escapeHtml(state.topic)}" placeholder="Örn. Athena, Kral Arthur, Antik Roma..." />
          <div class="fields">
            <div><label for="episode">Bölüm</label><input id="episode" type="number" min="1" value="${state.episode}"></div>
            <div><label for="length">Hedef süre (dakika)</label><select id="length"><option ${state.length==='15'?'selected':''}>15</option><option ${state.length==='10'?'selected':''}>10</option><option ${state.length==='5'?'selected':''}>5</option></select></div>
          </div>
          <button id="start" class="primary">✦ Üretim planını oluştur</button>
          <p class="micro">İlk sürümde demo iş akışı gösterilir. Gerçek üretim için AI servis bağlantıları ve barındırma kurulumu gerekir.</p>
        </section>

        <section class="workflow">
          <div class="section-head"><div><span class="kicker">02 / OTOMATİK İŞ AKIŞI</span><h2>Yapım ekipleri</h2></div><span class="muted">Sıralı görev devri</span></div>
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
          <div class="section-head"><div><span class="kicker">03 / SENARYO JÜRİSİ</span><h2>Üç aday, tek kazanan</h2></div><span class="pill violet">Kota koruma</span></div>
          <div class="candidates">
            ${candidate('A','Mitolojik aksiyon','Güçlü çatışma, yüksek tempo ve görsel ihtişam.','—')}
            ${candidate('B','Karakter draması','Athena’nın kararları, bedeller ve tanrılar arası entrika.','—')}
            ${candidate('C','Gizem & kehanet','Gizemli bir kehanet üzerinden özgün macera.','—')}
          </div>
          <div class="jury-note"><span>✦</span><div><b>Önce metin, sonra prodüksiyon.</b><small>Jüri değerlendirmesi tamamlanmadan video, görsel veya ses kotası kullanılmaz.</small></div></div>
          <button id="demo" class="secondary">Demo jüri değerlendirmesini göster</button>
          <div id="winner" class="winner hidden"></div>
        </section>

        <section class="panel quota">
          <div class="section-head"><div><span class="kicker">04 / KAYNAK YÖNETİMİ</span><h2>Servis kotaları</h2></div><span class="pill green">Öncelik: ücretsiz</span></div>
          <div class="quota-row"><span>Metin / senaryo</span><b>Servis bağlanmadı</b></div>
          <div class="quota-row"><span>Görsel üretimi</span><b>Servis bağlanmadı</b></div>
          <div class="quota-row"><span>Video üretimi</span><b>Servis bağlanmadı</b></div>
          <div class="quota-row"><span>Ses / dublaj</span><b>Servis bağlanmadı</b></div>
          <p class="micro">Kota takibi ancak servis API’leri bağlandığında gerçek verilerle çalışır. Uygulama limitleri aşmaya veya ücretli servisi izinsiz kullanmaya çalışmaz.</p>
        </section>
        <footer>AI STUDIO OS <span>·</span> İlk prototip 0.1</footer>
      </main>
    </div>`;

  document.querySelector('#start').addEventListener('click', () => {
    state.topic = document.querySelector('#topic').value.trim() || 'Yeni konu';
    state.episode = document.querySelector('#episode').value || '1';
    state.length = document.querySelector('#length').value;
    const btn = document.querySelector('#start');
    btn.textContent = '✓ Proje taslağı hazırlandı';
    btn.classList.add('done');
    document.querySelector('.command .micro').textContent =
      `${state.topic} · Bölüm ${state.episode} · ${state.length} dakika hedefi. Gerçek AI üretimi için servis bağlantısı bekleniyor.`;
  });
  document.querySelector('#demo').addEventListener('click', showDemo);
}

function team(key, title, desc) {
  return `<article class="team"><div class="team-icon">${icon(key)}</div><div><b>${title}</b><p>${desc}</p></div><span class="tag">Bekliyor</span></article>`;
}
function candidate(letter, title, desc, score) {
  return `<article class="candidate"><div class="letter">${letter}</div><div class="candidate-copy"><b>${title}</b><p>${desc}</p></div><span class="score">${score}</span></article>`;
}
function showDemo() {
  const winner = document.querySelector('#winner');
  winner.classList.remove('hidden');
  winner.innerHTML = `<div class="winner-top"><span class="pill green">DEMO SONUCU</span><b>Örnek jüri kararı</b></div>
    <h3>Senaryo B · Karakter draması</h3>
    <p>Bu örnek değerlendirmede karakter gelişimi ve 15 dakikalık anlatı bütünlüğü nedeniyle B seçildi. Bu gerçek AI değerlendirmesi değildir; servis bağlantısı henüz yapılmadı.</p>`;
  document.querySelector('#demo').textContent = 'Demo değerlendirmesi gösterildi';
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
render();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(()=>{}));
}
