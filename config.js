/* 우리집 펜트리 설정
   AI 기능(사진·영수증 읽기, 제품 정보)은 기본으로 꺼져 있어요.
   켜려면 ai-proxy 폴더의 안내대로 Cloudflare Worker를 만든 뒤,
   그 주소를 아래 따옴표 안에 넣으세요. 예) 'https://pantry-ai.내이름.workers.dev'
   API 키는 절대 이 파일에 넣지 마세요. 이 파일은 누구나 볼 수 있어요. */
window.PANTRY_CONFIG = {
  aiProxyUrl: ''
};
