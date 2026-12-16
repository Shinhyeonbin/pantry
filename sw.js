/* 우리집 펜트리 서비스워커: 오프라인에서도 앱 화면이 열리게 해요.
   재고 데이터는 여기서 다루지 않아요(폰 브라우저 저장소에 있어요).
   파일을 고쳐 올릴 때는 아래 VERSION 숫자를 하나 올려 주세요. */
const VERSION = 'pantry-v1';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'upload-9062ec872e376551.png', 'upload-aecbbee8771296e9.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;               // AI 요청(POST)은 건드리지 않음
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  const font = /fonts\.(googleapis|gstatic)\.com$|cdn\.jsdelivr\.net$/.test(url.hostname);
  if (!same && !font) return;
  if (req.mode === 'navigate' || (same && /\/(index\.html|config\.js)?$/.test(url.pathname))) {
    // 앱 화면과 설정은 새 버전을 먼저 시도하고, 오프라인이면 저장해 둔 것
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }
  // 아이콘·폰트는 저장해 둔 것을 먼저, 없으면 받아서 저장
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); }
    return r;
  })));
});
