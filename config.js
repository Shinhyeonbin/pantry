/* 우리집 펜트리 설정
   AI 기능(사진·영수증 읽기, 제품 정보)은 기본으로 꺼져 있어요.
   켜려면 ai-proxy 폴더의 안내대로 Cloudflare Worker를 만든 뒤,
   그 주소를 아래 따옴표 안에 넣으세요. 예) 'https://pantry-ai.내이름.workers.dev'
   API 키는 절대 이 파일에 넣지 마세요. 이 파일은 누구나 볼 수 있어요. */
window.PANTRY_CONFIG = {
  aiProxyUrl: ''
};

/* 가족 전용 링크: 주소 끝에 #code=가족코드 를 붙여 보내면,
   그 링크로 처음 연 폰에 가족 코드가 저장되고 주소에서는 바로 지워져요.
   (코드는 그 폰에만 저장되고 서버로 보내지지 않아요) */
(function () {
  try {
    var m = /(?:^#|&)code=([^&]+)/.exec(location.hash || '');
    if (!m) return;
    var c = decodeURIComponent(m[1]).trim();
    if (c) localStorage.setItem('pantry.aicode', c);
    history.replaceState(null, '', location.pathname + location.search);
  } catch (e) {}
})();
