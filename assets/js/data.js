/* =========================================================
   Portfolio content data
   - FEATURED: 대표 사례 요약 (상세는 projects/*.html)
   - ADDITIONAL: 추가 사례 (메인 페이지에서 상세 열람)
   - 새 사례 추가: 아래 배열에 객체를 추가하면 목록·필터·상세가 자동 반영됩니다.
   block types: p | points | kv | flow | table | shots | note
   tech: key of PORTFOLIO.tech  ·  cover: 프로젝트 대표 비주얼 HTML (projects/*.html 상단과 동일)
   images: 공개 승인이 필요한 화면은 <img data-src width height> 로 쓰고 approvals.js 에서 공개 여부를 관리합니다.
   thumb: shot(화면)이 비공개이면 small/big 텍스트 썸네일로 대신 표시합니다.
   ========================================================= */
window.PORTFOLIO = {
 "filters": [
  {
   "id": "all",
   "label": "전체"
  },
  {
   "id": "perf",
   "label": "성능·SQL"
  },
  {
   "id": "data",
   "label": "데이터 모델링·이관"
  },
  {
   "id": "arch",
   "label": "시스템 설계·권한"
  },
  {
   "id": "conc",
   "label": "동시성·이벤트"
  },
  {
   "id": "integ",
   "label": "외부 연동·리딩"
  },
  {
   "id": "pipe",
   "label": "데이터 파이프라인"
  },
  {
   "id": "incident",
   "label": "장애 분석"
  },
  {
   "id": "ai",
   "label": "AI 기능"
  },
  {
   "id": "app",
   "label": "앱·어드민"
  }
 ],
 "featured": [
  {
   "no": "01",
   "href": "projects/batch-optimization.html",
   "tags": [
    "perf",
    "pipe"
   ],
   "en": "Spring Batch Performance Optimization",
   "title": "PL/SQL 발송 배치를 Spring Batch로 전환하고, 50분 걸리던 단계를 4분으로",
   "summary": "청크 단위 조회가 매 회차 5만여 행을 읽고 정렬하던 원인을 실행계획에서 찾아, 조인 순서 힌트에서 복합 인덱스 설계로 개선했습니다.",
   "skills": [
    "SQL 튜닝",
    "실행계획 분석",
    "대용량 배치"
   ],
   "figure": "약 50분 <span class=\"to\">→</span> 약 4분",
   "figNote": "같은 배치 단계 · 약 100만 건 / 약 95만 건",
   "meta": "퀸텟시스템즈 · 2024.03 – 09",
   "client": null,
   "org": "퀸텟시스템즈",
   "service": "차세대 CRM 솔루션",
   "contract": "재직",
   "type": "대용량 배치 · 성능 개선",
   "role": "마케팅 발송 배치 담당",
   "tech": [
    "springbatch",
    "java",
    "plsql",
    "flyway",
    "eks"
   ],
   "cover": "<div class=\"cover\"><span class=\"cv-tag\">Spring Batch · chunk read</span><span class=\"cv-wm wm\">퀸텟시스템즈</span>\n<svg class=\"svg\" viewBox=\"0 0 640 400\" preserveAspectRatio=\"xMidYMid meet\" aria-hidden=\"true\">\n<text x=\"40\" y=\"168\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:112px;font-weight:600;letter-spacing:-6px;fill:#55555B\">50</text>\n<text x=\"186\" y=\"168\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:22px;fill:#55555B\">min</text>\n<text x=\"262\" y=\"150\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:44px;fill:#7950F2\">→</text>\n<text x=\"330\" y=\"168\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:112px;font-weight:600;letter-spacing:-6px;fill:#7950F2\">4</text>\n<text x=\"404\" y=\"168\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:22px;fill:#7950F2\">min</text>\n<rect x=\"40\" y=\"206\" width=\"560\" height=\"36\" rx=\"4\" fill=\"#2A2A2E\"/>\n<text x=\"54\" y=\"229\" class=\"ts t2\">튜닝 전 · 약 100만 건</text>\n<rect x=\"40\" y=\"252\" width=\"45\" height=\"36\" rx=\"4\" fill=\"#7950F2\"/>\n<text x=\"98\" y=\"275\" class=\"ts\">튜닝 후 · 약 95만 건</text>\n<line x1=\"40\" y1=\"320\" x2=\"600\" y2=\"320\" stroke=\"#262628\"/>\n<text x=\"40\" y=\"350\" class=\"tm t3\">rows read per chunk (chunk = 1,000)</text>\n<text x=\"600\" y=\"350\" text-anchor=\"end\" class=\"tm\"><tspan fill=\"#7C7C85\">56,804 → </tspan><tspan fill=\"#9775FA\">1,000</tspan></text>\n</svg></div>"
  },
  {
   "no": "02",
   "href": "projects/chat-migration.html",
   "tags": [
    "data"
   ],
   "en": "Chat Architecture & Data Migration",
   "title": "흩어진 채팅방 약 2만 개를 대화 손실 없이 약 5,500개로 합치는 이관 설계",
   "summary": "운행마다 생기던 채팅방을 '고객·기사 한 쌍에 방 하나'로 재설계하고, 고객사 개발자가 직접 실행해도 안전한 재실행 가능 이관 절차를 만들었습니다.",
   "skills": [
    "데이터 모델링",
    "운영 데이터 이관",
    "정합성 검증"
   ],
   "figure": "약 20,000 <span class=\"to\">→</span> 약 5,500",
   "figNote": "채팅방 수 · 2025년 7월 운영 데이터 기준 · 이관 설계",
   "meta": "모시러 · 2025.08 – 11",
   "org": "프리랜서",
   "service": "모시러",
   "contract": "외주 · (주)리보리 경유",
   "type": "데이터 모델링 · 이관 설계",
   "role": "채팅 구조 재설계 · 이관 절차 설계 · 기능 개발",
   "tech": [
    "nestjs",
    "socketio",
    "mssql",
    "mongodb"
   ],
   "cover": "<div class=\"cover\"><span class=\"cv-tag\">Chat rooms · migration design</span><span class=\"cv-wm wm\">모시러</span>\n<svg class=\"svg\" viewBox=\"0 0 640 400\" aria-hidden=\"true\"><rect x=\"40\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"53\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"66\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"79\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"92\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"105\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"118\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"131\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"144\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"157\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"170\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"183\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"196\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"209\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"222\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"235\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"248\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"261\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"274\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"287\" y=\"84\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"40\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"53\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"66\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"79\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"92\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"105\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"118\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"131\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"144\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"157\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"170\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"183\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"196\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"209\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"222\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"235\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"248\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"261\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"274\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"287\" y=\"97\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"40\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"53\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"66\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"79\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"92\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"105\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"118\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"131\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"144\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"157\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"170\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"183\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"196\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"209\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"222\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"235\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"248\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"261\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"274\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"287\" y=\"110\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"40\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"53\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"66\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"79\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"92\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"105\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"118\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"131\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"144\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"157\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"170\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"183\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"196\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"209\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"222\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"235\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"248\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"261\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"274\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"287\" y=\"123\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"40\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"53\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"66\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"79\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"92\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"105\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"118\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"131\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"144\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"157\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"170\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"183\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"196\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"209\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"222\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"235\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"248\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"261\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"274\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"287\" y=\"136\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"40\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"53\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"66\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"79\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"92\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"105\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"118\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"131\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"144\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"157\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"170\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"183\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"196\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"209\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"222\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"235\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"248\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"261\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"274\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"287\" y=\"149\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"40\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"53\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"66\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"79\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"92\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"105\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"118\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"131\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"144\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"157\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"170\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"183\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"196\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"209\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"222\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"235\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"248\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"261\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"274\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"287\" y=\"162\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"40\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"53\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"66\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"79\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"92\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"105\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"118\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"131\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"144\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"157\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"170\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"183\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"196\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"209\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"222\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"235\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"248\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"261\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"274\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"287\" y=\"175\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"40\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"53\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"66\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"79\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"92\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"105\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"118\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"131\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"144\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"157\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"170\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"183\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"196\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"209\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"222\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"235\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"248\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"261\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"274\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"287\" y=\"188\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"40\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"53\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"66\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"79\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"92\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"105\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"118\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"131\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"144\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"157\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"170\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"183\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"196\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"209\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"222\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"235\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"248\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"261\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"274\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"287\" y=\"201\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"#3A3A3F\"/><rect x=\"420\" y=\"100\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"436\" y=\"100\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"452\" y=\"100\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"468\" y=\"100\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"484\" y=\"100\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"500\" y=\"100\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"516\" y=\"100\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"532\" y=\"100\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"548\" y=\"100\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"564\" y=\"100\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"580\" y=\"100\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"420\" y=\"116\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"436\" y=\"116\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"452\" y=\"116\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"468\" y=\"116\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"484\" y=\"116\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"500\" y=\"116\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"516\" y=\"116\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"532\" y=\"116\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"548\" y=\"116\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"564\" y=\"116\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"580\" y=\"116\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"420\" y=\"132\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"436\" y=\"132\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"452\" y=\"132\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"468\" y=\"132\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"484\" y=\"132\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"500\" y=\"132\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"516\" y=\"132\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"532\" y=\"132\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"548\" y=\"132\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"564\" y=\"132\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"580\" y=\"132\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"420\" y=\"148\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"436\" y=\"148\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"452\" y=\"148\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"468\" y=\"148\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"484\" y=\"148\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"500\" y=\"148\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"516\" y=\"148\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"532\" y=\"148\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"548\" y=\"148\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"564\" y=\"148\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"580\" y=\"148\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"420\" y=\"164\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"436\" y=\"164\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"452\" y=\"164\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"468\" y=\"164\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"484\" y=\"164\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"500\" y=\"164\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"516\" y=\"164\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"532\" y=\"164\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"548\" y=\"164\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"564\" y=\"164\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/><rect x=\"580\" y=\"164\" width=\"13\" height=\"13\" rx=\"2\" fill=\"#7950F2\"/>\n<text x=\"352\" y=\"158\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:28px;fill:#7950F2\">→</text>\n<text x=\"40\" y=\"282\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:40px;font-weight:600;letter-spacing:-2px\">약 20,000</text>\n<text x=\"40\" y=\"310\" class=\"ts t3\">운행마다 생긴 채팅방</text>\n<text x=\"420\" y=\"282\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:40px;font-weight:600;letter-spacing:-2px;fill:#9775FA\">약 5,500</text>\n<text x=\"420\" y=\"310\" class=\"ts t3\">고객·기사 한 쌍에 방 하나</text>\n<text x=\"40\" y=\"362\" class=\"tm t3\">2025.07 운영 데이터 기준 · 칸 하나 ≈ 100개</text>\n</svg></div>"
  },
  {
   "no": "03",
   "href": "projects/multi-tenant-rbac.html",
   "tags": [
    "arch",
    "data"
   ],
   "en": "Multi-tenant SaaS & RBAC",
   "title": "Next.js 도입과 테넌트별 역할 기반 권한(RBAC) 모델 설계",
   "summary": "Next.js 서버는 로그인·쿠키만, 업무 로직은 Java API가 맡도록 책임을 나누고, 워크스페이스·팀·사용자 단위 권한 체계와 논리 데이터 모델을 설계했습니다.",
   "skills": [
    "인증·권한",
    "시스템 설계",
    "논리 모델링"
   ],
   "figure": "Browser <span class=\"to\">→</span> Next.js <span class=\"to\">→</span> Java API",
   "figNote": "인증과 비즈니스 로직의 책임 분리",
   "meta": "퀸텟시스템즈 · 2025.02 – 08",
   "org": "퀸텟시스템즈",
   "service": "자사 SaaS (로우코드)",
   "contract": "재직",
   "type": "인증 · 권한 설계",
   "role": "인증·RBAC 담당 · 전체 모델링",
   "tech": [
    "nextjs",
    "springboot",
    "jpa",
    "mysql",
    "jenkins",
    "eks"
   ],
   "cover": "<div class=\"cover\"><span class=\"cv-tag\">Auth · RBAC · multi-tenant</span><span class=\"cv-wm wm\">퀸텟시스템즈</span>\n<svg class=\"svg\" viewBox=\"0 0 640 400\" aria-hidden=\"true\">\n<rect x=\"40\" y=\"76\" width=\"150\" height=\"64\" rx=\"10\" class=\"node\"/><text x=\"58\" y=\"104\" class=\"tb\">Browser</text><text x=\"58\" y=\"124\" class=\"tm t3\">client</text>\n<path d=\"M190 108 H236\" class=\"ln\" marker-end=\"url(#cv-ah)\"/>\n<rect x=\"242\" y=\"76\" width=\"166\" height=\"64\" rx=\"10\" fill=\"#7950F2\"/><text x=\"260\" y=\"104\" class=\"tb tw\">Next.js Server</text><text x=\"260\" y=\"124\" class=\"tm\" fill=\"rgba(255,255,255,.78)\">login · cookie</text>\n<path d=\"M408 108 H454\" class=\"ln\" marker-end=\"url(#cv-ah)\"/>\n<rect x=\"460\" y=\"76\" width=\"140\" height=\"64\" rx=\"10\" class=\"node\"/><text x=\"478\" y=\"104\" class=\"tb\">Java API</text><text x=\"478\" y=\"124\" class=\"tm t3\">business logic</text>\n<rect x=\"245\" y=\"196\" width=\"150\" height=\"46\" rx=\"10\" class=\"node-a\"/><text x=\"320\" y=\"225\" text-anchor=\"middle\" class=\"tb\">Tenant</text>\n<path d=\"M320 242 V262 H112 V286 M320 262 V286 M320 262 H528 V286\" class=\"ln-m\"/>\n<rect x=\"40\" y=\"290\" width=\"144\" height=\"44\" rx=\"10\" class=\"node\"/><text x=\"112\" y=\"318\" text-anchor=\"middle\" class=\"ts\">Workspace</text>\n<rect x=\"248\" y=\"290\" width=\"144\" height=\"44\" rx=\"10\" class=\"node\"/><text x=\"320\" y=\"318\" text-anchor=\"middle\" class=\"ts\">Team</text>\n<rect x=\"456\" y=\"290\" width=\"144\" height=\"44\" rx=\"10\" class=\"node\"/><text x=\"528\" y=\"318\" text-anchor=\"middle\" class=\"ts\">User</text>\n<text x=\"40\" y=\"372\" class=\"tm t3\">conceptual · permission units</text>\n</svg></div>"
  },
  {
   "no": "04",
   "href": "projects/webhook-integration.html",
   "tags": [
    "conc",
    "integ"
   ],
   "en": "Multi-channel Customer Support Integration",
   "title": "동시에 도착하는 웹훅에 상담이 중복 생성되지 않게 — 채널·고객 단위 순차 처리",
   "summary": "카카오 상담톡·문자·이메일·전화 녹음·앱 채팅을 하나의 상담 이력으로 모으고, '조회 후 없으면 생성'이 겹치는 경쟁 조건을 키 단위 대기열로 해결했습니다.",
   "skills": [
    "비동기 처리",
    "동시성 제어",
    "외부 연동"
   ],
   "figure": "최대 4건 <span class=\"to\">→</span> 1건",
   "figNote": "연속 메시지 4건이 만드는 상담 수",
   "meta": "모시러 · 2026.08 – 11",
   "org": "프리랜서",
   "service": "모시러",
   "contract": "외주 · (주)리보리 경유",
   "type": "외부 연동 · 동시성",
   "role": "서버·어드민 · 웹훅 연동",
   "tech": [
    "nodejs",
    "express",
    "webhook",
    "azureblob"
   ],
   "cover": "<div class=\"cover\"><span class=\"cv-tag\">Webhook · per-key queue</span><span class=\"cv-wm wm\">모시러</span>\n<svg class=\"svg\" viewBox=\"0 0 640 400\" aria-hidden=\"true\"><rect x=\"40\" y=\"82\" width=\"104\" height=\"36\" rx=\"8\" class=\"node\"/><text x=\"56\" y=\"105\" class=\"ts\">상담톡</text><path d=\"M144 100 C200 100 200 200 246 200\" class=\"ln-m\"/><rect x=\"40\" y=\"134\" width=\"104\" height=\"36\" rx=\"8\" class=\"node\"/><text x=\"56\" y=\"157\" class=\"ts\">SMS</text><path d=\"M144 152 C200 152 200 200 246 200\" class=\"ln-m\"/><rect x=\"40\" y=\"186\" width=\"104\" height=\"36\" rx=\"8\" class=\"node\"/><text x=\"56\" y=\"209\" class=\"ts\">Email</text><path d=\"M144 204 C200 204 200 200 246 200\" class=\"ln-m\"/><rect x=\"40\" y=\"238\" width=\"104\" height=\"36\" rx=\"8\" class=\"node\"/><text x=\"56\" y=\"261\" class=\"ts\">Call</text><path d=\"M144 256 C200 256 200 200 246 200\" class=\"ln-m\"/><rect x=\"40\" y=\"290\" width=\"104\" height=\"36\" rx=\"8\" class=\"node\"/><text x=\"56\" y=\"313\" class=\"ts\">App</text><path d=\"M144 308 C200 308 200 200 246 200\" class=\"ln-m\"/>\n<rect x=\"250\" y=\"160\" width=\"190\" height=\"80\" rx=\"12\" class=\"node-q\"/><rect x=\"270\" y=\"184\" width=\"32\" height=\"32\" rx=\"6\" fill=\"#7950F2\" stroke=\"#7950F2\"/><rect x=\"312\" y=\"184\" width=\"32\" height=\"32\" rx=\"6\" fill=\"#2E2E33\" stroke=\"#46464A\"/><rect x=\"354\" y=\"184\" width=\"32\" height=\"32\" rx=\"6\" fill=\"#2E2E33\" stroke=\"#46464A\"/><rect x=\"396\" y=\"184\" width=\"32\" height=\"32\" rx=\"6\" fill=\"#2E2E33\" stroke=\"#46464A\"/>\n<text x=\"256\" y=\"262\" class=\"tm t3\">채널 + 고객 키 · 순차 처리</text>\n<path d=\"M440 200 H486\" class=\"ln-a\" marker-end=\"url(#cv-ah-a)\"/>\n<rect x=\"492\" y=\"168\" width=\"110\" height=\"64\" rx=\"12\" fill=\"#7950F2\"/><text x=\"547\" y=\"196\" text-anchor=\"middle\" class=\"tb tw\">상담 1건</text><text x=\"547\" y=\"216\" text-anchor=\"middle\" class=\"tm\" fill=\"rgba(255,255,255,.78)\">최대 4 → 1</text>\n<text x=\"40\" y=\"372\" class=\"tm t3\">동시 웹훅 4건 → 첫 건이 상담 생성, 나머지는 이어 붙음</text>\n</svg></div>"
  },
  {
   "no": "05",
   "href": "projects/coupon-system.html",
   "tags": [
    "integ"
   ],
   "en": "S-OIL Digital Coupon System",
   "title": "S-OIL 지류 세차쿠폰 모바일 전환 — 8개 시스템을 거치는 변경의 개발 리딩",
   "summary": "기존 쿠폰·정산 소스를 분석해 변경 범위를 산정하고 업무를 나눈 뒤, 기존 흐름과의 일관성·하드코딩·예외 처리를 기준으로 코드를 검토했습니다.",
   "skills": [
    "개발 리딩",
    "외부 시스템 연동",
    "코드 검토"
   ],
   "figure": "운영 반영",
   "figNote": "CRM · App · POS · 금결원 · ERP · BI · e-Biz · PRM",
   "meta": "퀸텟시스템즈 · 2024.10 – 2025.01",
   "org": "퀸텟시스템즈",
   "client": "S-OIL",
   "service": "세차쿠폰",
   "contract": "재직 · 고객사 프로젝트",
   "type": "개발 리딩 · 시스템 연동",
   "role": "범위 산정 · 업무 분배 · 코드 검토",
   "tech": [
    "springboot",
    "oracle",
    "plsql"
   ],
   "cover": "<div class=\"cover\"><span class=\"cv-tag\">Coupon lifecycle · 8 systems</span><span class=\"cv-wm wm\">S-OIL</span>\n<svg class=\"svg\" viewBox=\"0 0 640 400\" aria-hidden=\"true\"><text x=\"40\" y=\"108\" class=\"tm t3\">01 발급</text><rect x=\"40\" y=\"122\" width=\"100\" height=\"50\" rx=\"10\" fill=\"#7950F2\"/><text x=\"54\" y=\"152\" class=\"tb tw\" style=\"font-size:13px\">CRM</text><rect x=\"40\" y=\"186\" width=\"100\" height=\"50\" rx=\"10\" class=\"node\"/><text x=\"54\" y=\"216\" class=\"tb \" style=\"font-size:13px\">App</text><path d=\"M140 147 H152\" class=\"ln\"/><text x=\"154\" y=\"108\" class=\"tm t3\">02 사용</text><rect x=\"154\" y=\"122\" width=\"100\" height=\"50\" rx=\"10\" class=\"node\"/><text x=\"168\" y=\"152\" class=\"tb \" style=\"font-size:13px\">POS</text><rect x=\"154\" y=\"186\" width=\"100\" height=\"50\" rx=\"10\" class=\"node\"/><text x=\"168\" y=\"216\" class=\"tb \" style=\"font-size:13px\">금결원</text><path d=\"M254 147 H266\" class=\"ln\"/><text x=\"268\" y=\"108\" class=\"tm t3\">03 적재</text><rect x=\"268\" y=\"122\" width=\"100\" height=\"50\" rx=\"10\" fill=\"#7950F2\"/><text x=\"282\" y=\"152\" class=\"tb tw\" style=\"font-size:13px\">CRM</text><path d=\"M368 147 H380\" class=\"ln\"/><text x=\"382\" y=\"108\" class=\"tm t3\">04 정산</text><rect x=\"382\" y=\"122\" width=\"100\" height=\"50\" rx=\"10\" class=\"node\"/><text x=\"396\" y=\"152\" class=\"tb \" style=\"font-size:13px\">ERP</text><rect x=\"382\" y=\"186\" width=\"100\" height=\"50\" rx=\"10\" class=\"node\"/><text x=\"396\" y=\"216\" class=\"tb \" style=\"font-size:13px\">e-Biz·PRM</text><path d=\"M482 147 H494\" class=\"ln\"/><text x=\"496\" y=\"108\" class=\"tm t3\">05 분석</text><rect x=\"496\" y=\"122\" width=\"100\" height=\"50\" rx=\"10\" class=\"node\"/><text x=\"510\" y=\"152\" class=\"tb \" style=\"font-size:13px\">BI</text>\n<rect x=\"40\" y=\"290\" width=\"12\" height=\"12\" rx=\"3\" fill=\"#7950F2\"/><text x=\"60\" y=\"301\" class=\"ts t2\">개발 담당 (CRM)</text>\n<text x=\"40\" y=\"350\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:30px;font-weight:600;letter-spacing:-1px\">지류 → 모바일</text>\n<text x=\"600\" y=\"350\" text-anchor=\"end\" class=\"tm t3\">실 운영 반영</text>\n</svg></div>"
  },
  {
   "no": "06",
   "href": "projects/driving-events.html",
   "tags": [
    "conc"
   ],
   "en": "Real-time Driving Event Processing",
   "title": "동시에 쏟아지는 위험운전 감지 신호를 정확히 세기",
   "summary": "5분 안에 5번 감지되면 경고하는 집계를 범위 잠금으로 보호하고, 감지·운행 종료 처리의 잠금 순서를 맞춰 교착을 막았습니다.",
   "skills": [
    "이벤트 처리",
    "트랜잭션·잠금",
    "데이터 정합성"
   ],
   "figure": "5분 · 5회",
   "figNote": "경고 푸시 발생 기준",
   "meta": "모시러 · 2026.08 – 11",
   "org": "프리랜서",
   "service": "모시러",
   "contract": "외주 · (주)리보리 경유",
   "type": "이벤트 처리 · 트랜잭션",
   "role": "기사 앱 · 서버",
   "tech": [
    "reactnative",
    "mssql"
   ],
   "cover": "<div class=\"cover\"><span class=\"cv-tag\">Driving events · 5 min / 5 hits</span><span class=\"cv-wm wm\">모시러</span>\n<div class=\"cover-drive\"><div class=\"cd-push\"><img data-src=\"assets/images/driving-warning-push.png\" width=\"385\" height=\"112\" alt=\"\" loading=\"lazy\"></div>\n<div class=\"cd-count\"><span class=\"tm\">5분 집계</span><i class=\"on\"></i><i class=\"on\"></i><i class=\"on\"></i><i class=\"on\"></i><i class=\"hit\"></i><span class=\"lbl\">경고</span></div>\n<div class=\"phone cd-phone\"><div class=\"screen\"><img data-src=\"assets/images/driving-result.png\" width=\"396\" height=\"804\" alt=\"\" loading=\"lazy\"></div></div></div></div>"
  },
  {
   "no": "07",
   "href": "projects/football-analytics.html",
   "tags": [
    "pipe",
    "data"
   ],
   "en": "Football Rating Analytics",
   "title": "경기 110만여 건을 수집해 레이팅으로 보여 주는 데스크톱 프로그램",
   "summary": "공개 API 없이 페이지 데이터 형식을 분석해 수집기를 만들고, MySQL → SQLite 변환과 Worker Threads 기반 계산까지 설치 파일 하나로 배포했습니다.",
   "skills": [
    "데이터 수집",
    "병렬 처리",
    "단독 개발"
   ],
   "figure": "110만여 경기",
   "figNote": "235개 리그 · 12,673개 팀 · 배당 177만여 건",
   "meta": "개인 의뢰 · 2025.11 – 12",
   "org": "프리랜서",
   "service": "축구 팀 레이팅 분석",
   "contract": "개인 의뢰",
   "type": "데이터 수집 · 데스크톱 앱",
   "role": "단독 개발",
   "tech": [
    "python",
    "mysql",
    "sqlite",
    "electron",
    "react",
    "workers"
   ],
   "cover": "<div class=\"cover\"><span class=\"cv-tag\">Collection → desktop app</span><span class=\"cv-wm wm\">개인 의뢰</span>\n<svg class=\"svg\" viewBox=\"0 0 640 400\" aria-hidden=\"true\">\n<text x=\"40\" y=\"160\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:92px;font-weight:600;letter-spacing:-5px\">110만<tspan fill=\"#7950F2\" style=\"font-size:56px\">+</tspan></text>\n<text x=\"40\" y=\"192\" class=\"ts t2\">수집한 경기 · 결과와 배당 정보</text><rect x=\"40\" y=\"216\" width=\"106\" height=\"48\" rx=\"10\" class=\"node\"/><image href=\"assets/icons/python.svg\" x=\"52\" y=\"230\" width=\"20\" height=\"20\"/><text x=\"80\" y=\"245\" class=\"ts tb\">Python</text><path d=\"M146 240 H160\" class=\"ln\"/><rect x=\"162\" y=\"216\" width=\"106\" height=\"48\" rx=\"10\" class=\"node\"/><image href=\"assets/icons/mysql.svg\" x=\"174\" y=\"230\" width=\"20\" height=\"20\"/><text x=\"202\" y=\"245\" class=\"ts tb\">MySQL</text><path d=\"M268 240 H282\" class=\"ln\"/><rect x=\"284\" y=\"216\" width=\"106\" height=\"48\" rx=\"10\" class=\"node\"/><image href=\"assets/icons/sqlite.svg\" x=\"296\" y=\"230\" width=\"20\" height=\"20\"/><text x=\"324\" y=\"245\" class=\"ts tb\">SQLite</text><path d=\"M390 240 H404\" class=\"ln\"/><rect x=\"406\" y=\"216\" width=\"106\" height=\"48\" rx=\"10\" class=\"node\"/><image href=\"assets/icons/electron.svg\" x=\"418\" y=\"230\" width=\"20\" height=\"20\"/><text x=\"446\" y=\"245\" class=\"ts tb\">Electron</text><path d=\"M512 240 H526\" class=\"ln\"/><rect x=\"528\" y=\"216\" width=\"72\" height=\"48\" rx=\"10\" fill=\"#7950F2\"/><text x=\"564\" y=\"245\" text-anchor=\"middle\" class=\"ts tb tw\">.exe</text>\n<text x=\"40\" y=\"340\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:22px;font-weight:600\">235</text><text x=\"88\" y=\"340\" class=\"ts t3\">리그</text><text x=\"150\" y=\"340\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:22px;font-weight:600\">12,673</text><text x=\"236\" y=\"340\" class=\"ts t3\">팀</text><text x=\"290\" y=\"340\" font-family=\"JetBrains Mono, monospace\" style=\"font-size:22px;font-weight:600\">177만+</text><text x=\"376\" y=\"340\" class=\"ts t3\">배당</text>\n</svg></div>"
  }
 ],
 "additional": [
  {
   "id": "card-duplicate",
   "no": "A1",
   "tags": [
    "incident"
   ],
   "title": "S-OIL 제휴 카드 중복 발급 장애 분석",
   "short": "싱글톤 객체에 남은 이전 요청 값이 원인 · 재현 후 최소 수정",
   "org": "퀸텟시스템즈",
   "period": "2023.04 – 06",
   "role": "SM 지원 투입 · 장애 원인 분석·수정",
   "stack": "Spring Boot · Oracle · Netty",
   "status": "운영 장애 해소",
   "blocks": [
    {
     "type": "p",
     "text": "신규 CRM 오픈 직후, 한 사람에게 한 장만 나가야 할 제휴 카드가 여러 장 발급되고 포인트가 잘못 적립되는 장애가 발생했습니다."
    },
    {
     "type": "table",
     "caption": "모든 요청이 객체 하나(싱글톤)를 이어서 쓰는 구조 · 요청이 겹친 것이 아니라 앞 요청의 값이 남은 문제",
     "head": [
      "순서",
      "요청 1 (고객 A)",
      "요청 2 (고객 B)",
      "싱글톤에 저장된 고객"
     ],
     "rows": [
      [
       "1",
       "A를 저장하고 발급",
       "",
       "A"
      ],
      [
       "2",
       "끝나면서 값을 비우지 않음",
       "",
       "A가 남아 있음"
      ],
      [
       "3",
       "",
       "일부 처리 경로에서 B로 바꾸지 않음",
       "여전히 A"
      ],
      [
       "4",
       "",
       "A에게 카드를 또 발급",
       "A"
      ]
     ]
    },
    {
     "type": "kv",
     "items": [
      [
       "구조",
       "제휴사와는 정해진 시간에만 소켓 통신(Netty)으로 데이터를 주고받아 요청이 동시에 겹치지 않았습니다. 동시성 문제가 아니라, 차례로 처리되는 요청 사이에 앞 요청의 값이 남는 문제였습니다."
      ],
      [
       "원인",
       "제휴사 통신을 맡은 싱글톤 객체가 요청을 처리한 뒤 값을 비우지 않아, 일부 처리 경로에서 이전 요청의 고객 정보가 그대로 쓰였습니다."
      ],
      [
       "해결",
       "로컬에 제휴사 통신 환경을 그대로 띄우고 문제가 된 데이터를 넣어 디버깅했습니다. 운영 중인 시스템의 구조를 바꾸는 것은 위험이 커서, 요청이 끝날 때마다 값을 비우도록 고쳤습니다. 포인트 오적립도 같은 원인이었습니다."
      ],
      [
       "결과",
       "중복 발급·오적립 해소, 데이터 정합성 확보"
      ]
     ]
    }
   ],
   "client": "S-OIL",
   "thumb": {
    "big": "요청 1 <span class=\"to\">→</span> 2",
    "small": "싱글톤에 남은 앞 요청의 값"
   },
   "tech": [
    "springboot",
    "oracle",
    "netty"
   ]
  },
  {
   "id": "message-duplicate",
   "no": "A2",
   "tags": [
    "incident",
    "perf"
   ],
   "title": "마케팅 메시지 중복 발송 원인 분석",
   "short": "회차마다 초기화되지 않은 변수로 대상이 누적 발송",
   "org": "퀸텟시스템즈",
   "period": "2024.01 – 02",
   "role": "데상트 CRM 유지보수 · 요청 대응·정합성 점검",
   "stack": "Java · Batch",
   "blocks": [
    {
     "type": "p",
     "text": "5만 건을 1,000건씩 50회로 나눠 보내는 발송 배치에서, 설정 건수보다 훨씬 많은 메시지가 나간 현상을 유지보수 중 발견했습니다."
    },
    {
     "type": "table",
     "caption": "회차별 실제 발송 건수 · 앞 회차 대상이 누적됨",
     "head": [
      "회차",
      "1회차",
      "2회차",
      "3회차",
      "…",
      "50회차",
      "수정 후 (회차당)"
     ],
     "rows": [
      [
       "발송 건수",
       "1,000",
       "2,000",
       "3,000",
       "…",
       "50,000",
       "1,000"
      ]
     ]
    },
    {
     "type": "kv",
     "items": [
      [
       "발견",
       "기존에 구축된 발송 배치 프로세스를 따라가며 원인을 찾았습니다."
      ],
      [
       "원인",
       "이중 for문에서 회차마다 초기화해야 할 변수를 비우지 않아, 각 회차가 새 1,000건이 아니라 앞 회차 대상까지 누적해 다시 보내고 있었습니다. 원인은 단순했지만 고객에게 메시지가 중복으로 나가는 무거운 현상이었습니다."
      ],
      [
       "결과",
       "회차별 변수 초기화로 설정 건수만 발송"
      ]
     ]
    }
   ],
   "client": "DESCENTE",
   "thumb": {
    "big": "1,000 <span class=\"to\">→</span> 50,000",
    "small": "회차마다 누적된 발송 대상"
   },
   "tech": [
    "java"
   ]
  },
  {
   "id": "promotion-model",
   "no": "A3",
   "tags": [
    "data"
   ],
   "title": "이벤트·리워드·캠페인 통합 모델링",
   "short": "따로 관리하던 세 기능을 '프로모션' 하나의 구조로",
   "org": "퀸텟시스템즈",
   "period": "2022.06 – 2023.03",
   "role": "S-OIL 보너스카드 구축 · 프로모션 파트 (설계 1명·개발 3명)",
   "stack": "Spring Boot · Oracle",
   "status": "오픈 후 운영 중",
   "blocks": [
    {
     "type": "flow",
     "steps": [
      [
       "이벤트",
       "개별 관리"
      ],
      [
       "리워드",
       "개별 관리"
      ],
      [
       "캠페인",
       "개별 관리"
      ],
      [
       "프로모션",
       "공통 개념으로 재모델링",
       true
      ]
     ]
    },
    {
     "type": "kv",
     "items": [
      [
       "당첨 방식",
       "구매 후 즉시 · 응모 후 즉시 · 응모 후 일괄"
      ],
      [
       "대상",
       "전체 · 특정 대상자 집단"
      ],
      [
       "처리",
       "경품 · 응모 · 추첨 · 보상 · 메시지 발송"
      ]
     ]
    },
    {
     "type": "kv",
     "items": [
      [
       "문제",
       "경품·응모·추첨·보상을 다루는 이벤트·리워드·캠페인이 따로 관리되고 있었고, 고객사는 이를 하나로 합쳐 관리하길 원했습니다."
      ],
      [
       "해결",
       "세 개념을 아우르는 상위 개념을 정의해 데이터 모델과 화면을 다시 설계했습니다. 오류가 나면 업무 단위로 한꺼번에 되돌리도록 트랜잭션을 묶었습니다."
      ],
      [
       "결과",
       "오픈 후 현재도 운영 중"
      ]
     ]
    }
   ],
   "client": "S-OIL",
   "thumb": {
    "big": "3 <span class=\"to\">→</span> 1",
    "small": "이벤트 · 리워드 · 캠페인 → 프로모션"
   },
   "tech": [
    "springboot",
    "oracle"
   ]
  },
  {
   "id": "survey",
   "no": "A4",
   "tags": [
    "data",
    "integ"
   ],
   "title": "S-OIL 고객 설문 시스템",
   "short": "대상자 추출부터 보상 지급·집계까지 · 분기 5만 명",
   "org": "퀸텟시스템즈",
   "period": "2023.10 – 12",
   "role": "설문 모델·화면·백엔드·통계 개발",
   "stack": "Spring Boot · Oracle · JSP",
   "status": "분기마다 5만 명 발송 · 운영 중",
   "blocks": [
    {
     "type": "flow",
     "steps": [
      [
       "대상자 추출",
       "기존 CRM 대상자 집단 재사용"
      ],
      [
       "링크 발송",
       "기존 발송 시스템"
      ],
      [
       "응답 검증",
       "중복 응답, 기한 만료"
      ],
      [
       "보상 지급",
       "응답자 리워드"
      ],
      [
       "집계·보고",
       "BI 분석용 집계 데이터, 관리자 자동 메일"
      ]
     ]
    },
    {
     "type": "p",
     "text": "새로 만들기보다 기존 CRM의 대상자 집단과 발송 시스템을 재사용하고, 설문 고유의 응답 검증·보상·집계를 붙였습니다. 결과적으로 분기마다 5만 명에게 발송하며 현재도 운영 중입니다."
    }
   ],
   "client": "S-OIL",
   "thumb": {
    "big": "5만 명<span class=\"to\"> / 분기</span>",
    "small": "대상자 추출 → 발송 → 보상 → 집계"
   },
   "tech": [
    "springboot",
    "oracle",
    "jsp"
   ]
  },
  {
   "id": "ai-attire",
   "no": "A5",
   "tags": [
    "ai",
    "app"
   ],
   "title": "AI 복장 판별",
   "short": "관리자가 눈으로 보던 검수를 사진 두 장으로",
   "org": "모시러",
   "period": "2026.08 – 11",
   "role": "기사 앱·서버",
   "stack": "Node.js · Python · OpenCV · Slack",
   "status": "개발·내부 테스트 완료 · 운영 반영 예정",
   "pending": true,
   "blocks": [
    {
     "type": "p",
     "text": "의전 서비스는 기사의 정장 착용이 곧 품질입니다. 기사가 상·하의를 찍으면 사진 품질 검사, AI 판정, 기록과 관리자 알림까지 자동으로 이어지게 만들었습니다."
    },
    {
     "type": "flow",
     "steps": [
      [
       "상·하의 촬영",
       "촬영 가이드 화면"
      ],
      [
       "사진 품질 검사",
       "어둡거나 흔들린 사진은 AI 전에 재촬영 요청 (OpenCV)"
      ],
      [
       "사진 저장",
       "AI에는 잠깐만 열리는 링크, DB에는 계속 열리는 링크"
      ],
      [
       "AI 판정",
       "헷갈리는 예시 11장과 함께 · 정장·캐주얼·판단 불가, 색상",
       true
      ],
      [
       "기록·알림",
       "기준 미달이면 Slack으로 관리자에게"
      ]
     ]
    },
    {
     "type": "kv",
     "items": [
      [
       "입력 검증",
       "어둡거나 흔들린 사진은 AI를 부르기 전에 OpenCV로 걸러 재촬영을 요청했습니다."
      ],
      [
       "응답 형식",
       "패딩, 조끼, 기능성 슬랙스, 등산복 바지처럼 판단이 갈리는 옷 사진 11장을 예시로 함께 보여 주고, 답은 정해진 형식(JSON)으로만 받아 판정 기준을 고정했습니다."
      ],
      [
       "비용",
       "품질 미달 사진은 AI 호출 전에 걸러 내고, 예시 사진은 고정 주소로 넣어 요청마다 반복되는 부분을 AI 쪽 캐시로 다시 쓰게 했습니다."
      ],
      [
       "실패 처리",
       "AI 호출이 실패해도 기록은 남기고, Slack 알림이 실패해도 복장 등록은 성공으로 처리한 뒤 알림 여부만 따로 기록했습니다."
      ],
      [
       "접근 범위",
       "AI에는 잠깐만 열리는 링크를 주고, DB에는 계속 열리는 링크를 저장했습니다."
      ]
     ]
    },
    {
     "type": "shots",
     "items": [
      [
       "assets/images/attire-guide.png",
       "① 촬영 가이드"
      ],
      [
       "assets/images/attire-quality-reject.png",
       "② 품질 검사에서 반려"
      ],
      [
       "assets/images/attire-not-met.png",
       "④ 기준 미충족"
      ],
      [
       "assets/images/attire-passed.png",
       "④ 검수 통과"
      ]
     ]
    }
   ],
   "client": "모시러",
   "thumb": {
   "shot": "assets/images/attire-passed.png",
   "small": "사진 품질 검사 → AI 판정 → 알림",
   "big": "OpenCV <span class=\"to\">→</span> AI"
  },
   "tech": [
    "nodejs",
    "python",
    "opencv",
    "slack"
   ]
  },
  {
   "id": "ai-briefing",
   "no": "A6",
   "tags": [
    "ai",
    "app"
   ],
   "title": "AI 운행 브리핑",
   "short": "전담 기사가 바뀌어도 고객 응대는 그대로",
   "org": "모시러",
   "period": "2026.08 – 11",
   "role": "기사 앱·서버",
   "stack": "Node.js",
   "status": "개발·내부 테스트 완료 · 운영 반영 예정",
   "pending": true,
   "blocks": [
    {
     "type": "p",
     "text": "고객마다 1순위 전담 기사가 있고, 이 기사는 운행이 끝날 때마다 탑승 위치·차 키 받는 법·선호 경로 같은 인수인계를 남깁니다. 기사가 바뀌면 새 기사가 이 기록을 AI가 정리한 브리핑으로 바로 볼 수 있게 했습니다."
    },
    {
     "type": "kv",
     "items": [
      [
       "근거 검증",
       "브리핑 항목마다 근거가 되는 입력값을 연결해, 근거가 비어 있으면 AI가 무엇을 썼든 저장하지 않았습니다. 빈 값은 '데이터 없음'으로 넘겨 AI가 추측으로 채우지 않게 했습니다."
      ],
      [
       "응답 형식",
       "AI가 자유롭게 글을 쓰는 대신 항목별 형식으로만 답하게 해, 화면에 항상 같은 모양으로 보여 줄 수 있게 했습니다. 항목을 추가할 때는 목록에 한 줄만 넣으면 지시문·응답 형식·저장 구조가 함께 바뀌게 했습니다."
      ],
      [
       "권한 검증",
       "작성과 조회 모두 그 고객의 현재 1순위 기사인지 확인해, 고객의 특이사항이 다른 기사에게 노출되지 않게 했습니다."
      ]
     ]
    },
    {
     "type": "shots",
     "items": [
      [
       "assets/images/briefing-handover.png",
       "전임 기사의 인수인계 작성"
      ],
      [
       "assets/images/briefing-ai.png",
       "후임 기사의 AI 브리핑"
      ],
      [
       "assets/images/briefing-vehicle-photos.png",
       "브리핑 · 차량 사진"
      ]
     ]
    }
   ],
   "client": "모시러",
   "thumb": {
   "shot": "assets/images/briefing-ai.png",
   "small": "근거가 빈 항목은 저장하지 않음",
   "big": "인수인계 <span class=\"to\">→</span> 브리핑"
  },
   "tech": [
    "nodejs"
   ]
  },
  {
   "id": "accident",
   "no": "A7",
   "tags": [
    "app",
    "integ"
   ],
   "title": "사고 처리",
   "short": "전화와 메신저로 하던 일을 하나의 흐름으로",
   "org": "모시러",
   "period": "2026.08 – 11",
   "role": "앱·어드민",
   "stack": "React Native · Next.js · 알림톡 · Slack",
   "status": "개발·내부 테스트 완료 · 운영 반영 예정",
   "pending": true,
   "blocks": [
    {
     "type": "p",
     "text": "사고 접수부터 보험, 공업소 견적, 입·출고, 보상까지 이어지는 과정을 기사 앱·어드민·알림톡으로 연결해, 운영자가 단계마다 직접 연락하지 않아도 진행 상황이 공유되게 했습니다."
    },
    {
     "type": "flow",
     "steps": [
      [
       "사고 접수",
       "파손 부위·사진"
      ],
      [
       "보험 접수",
       "접수번호 등록"
      ],
      [
       "공업소 견적",
       "견적 등록"
      ],
      [
       "입고·출고",
       "입고 가능일 확인"
      ],
      [
       "보상",
       "이체 확인증·Slack 알림"
      ]
     ]
    },
    {
     "type": "note",
     "label": "알림",
     "text": "단계마다 기사·고객에게 알림톡 11종이 자동으로 발송됩니다."
    },
    {
     "type": "shots",
     "items": [
      [
       "assets/images/accident-damage-select.png",
       "파손 부위 선택"
      ],
      [
       "assets/images/accident-register.png",
       "사고 접수 등록"
      ],
      [
       "assets/images/accident-detail.png",
       "사고 접수 상세"
      ],
      [
       "assets/images/complaint-register.png",
       "고객 불만 등록"
      ]
     ]
    }
   ],
   "client": "모시러",
   "thumb": {
   "shot": "assets/images/accident-damage-select.png",
   "small": "접수 → 보험 → 견적 → 입·출고 → 보상",
   "big": "알림톡 11종"
  },
   "tech": [
    "reactnative",
    "nextjs",
    "kakao",
    "slack"
   ]
  },
  {
   "id": "checklist",
   "no": "A8",
   "tags": [
    "app"
   ],
   "title": "체크리스트 및 종료보고",
   "short": "기사가 남긴 기록을 고객과 운영자가 함께 · 앱 3종·어드민",
   "org": "모시러",
   "period": "2026.02 – 05",
   "role": "기사 앱·고객 앱·어드민 화면과 API",
   "stack": "React Native · Next.js · Node.js · OCR",
   "status": "개발·내부 테스트 완료 · 운영 반영 예정",
   "pending": true,
   "blocks": [
    {
     "type": "p",
     "text": "기사가 운행 전·중·후에 차량 상태와 사진, 영수증을 남기면 고객은 이용내역에서, 운영자는 어드민에서 같은 기록을 확인합니다. 기사 앱·고객 앱·어드민 세 곳의 화면과 API를 함께 만들었습니다."
    },
    {
     "type": "points",
     "items": [
      [
       "입력 부담 줄이기",
       "실비 영수증은 OCR로 금액을 읽어 오고, 사진에는 촬영 시각을 새겨 따로 증빙하지 않아도 되게 했습니다."
      ],
      [
       "수정 기한은 운영자가",
       "운행 전 체크리스트와 종료보고를 등록한 뒤 언제까지 고칠 수 있는지 운영자가 정하고, 그 기한에 따라 기사 앱에서 수정 가능 여부가 바뀌게 했습니다."
      ]
     ]
    },
    {
     "type": "shots",
     "items": [
      [
       "assets/images/checklist-list.png",
       "체크리스트·종료보고 목록"
      ],
      [
       "assets/images/checklist-pre-drive.png",
       "운행 전 체크리스트"
      ]
     ]
    }
   ],
   "client": "모시러",
   "thumb": {
   "shot": "assets/images/checklist-pre-drive.png",
   "small": "운행 전·중·후 기록을 함께 확인",
   "big": "앱 3종 · 어드민"
  },
   "tech": [
    "reactnative",
    "nextjs",
    "nodejs",
    "ocr"
   ]
  },
  {
   "id": "training",
   "no": "A9",
   "tags": [
    "app"
   ],
   "title": "서비스 멘트 교육",
   "short": "듣고, 따라 말하고, 받아쓰기로 확인",
   "org": "모시러",
   "period": "2026.02 – 05",
   "role": "기사 앱·서버",
   "stack": "React Native · WebView · 음성 인식",
   "status": "개발·내부 테스트 완료 · 운영 반영 예정",
   "pending": true,
   "blocks": [
    {
     "type": "p",
     "text": "기사가 인사, 문 열어 드리기, 경로 안내 같은 응대 멘트를 예시 음성으로 듣고 따라 말하면, 녹음을 글로 바꿔 제대로 말했는지 확인하는 교육 기능입니다."
    },
    {
     "type": "points",
     "items": [
      [
       "교육 과정은 데이터로",
       "신규·복귀·재교육 기사마다 거치는 단계가 달라, 단계 구성을 코드가 아닌 데이터로 관리해 운영자가 과정을 바꿀 수 있게 했습니다."
      ],
      [
       "웹 화면에서 휴대폰 녹음 쓰기",
       "교육 화면은 웹으로 만들고, 녹음은 앱의 기능을 불러 쓰도록 연결했습니다."
      ]
     ]
    },
    {
     "type": "shots",
     "items": [
      [
       "assets/images/training-greeting.png",
       "고객 만남 인사"
      ],
      [
       "assets/images/training-door.png",
       "문 열어 드리기"
      ]
     ]
    }
   ],
   "client": "모시러",
   "thumb": {
   "shot": "assets/images/training-greeting.png",
   "small": "따라 말한 녹음을 글로 바꿔 확인",
   "big": "듣기 <span class=\"to\">→</span> 받아쓰기"
  },
   "tech": [
    "reactnative"
   ]
  },
  {
   "id": "rn-webview",
   "no": "A10",
   "tags": [
    "app"
   ],
   "title": "React Native WebView 및 Native 기능 연동",
   "short": "웹으로 만든 앱에서 카메라·녹음·센서·파일 쓰기",
   "org": "모시러",
   "period": "2025.08 – 2026.11",
   "role": "기사·고객 앱",
   "stack": "React Native · WebView",
   "status": "개발·내부 테스트 완료 · 운영 반영 예정",
   "pending": true,
   "blocks": [
    {
     "type": "p",
     "text": "기사·고객 앱은 화면을 웹(WebView)으로 띄우는 구조입니다. 카메라·녹음·센서·파일처럼 웹만으로는 안 되는 기능을 앱과 연결하는 일을 맡았습니다."
    },
    {
     "type": "flow",
     "steps": [
      [
       "Web 화면",
       "카메라·갤러리·파일·녹음 요청"
      ],
      [
       "Bridge",
       "WebView 메시지"
      ],
      [
       "Native",
       "앱이 기기 기능 처리",
       true
      ],
      [
       "Web 화면",
       "결과 수신"
      ]
     ]
    },
    {
     "type": "points",
     "items": [
      [
       "웹 화면과 앱 연결",
       "웹에서 카메라, 갤러리, 파일 첨부·다운로드, 녹음을 요청하면 앱이 처리해 결과를 돌려주게 만들고, iOS에서 파일 업로드가 실패하던 문제를 고쳤습니다."
      ],
      [
       "앱이 무거워지던 문제",
       "이미지를 반복해서 불러오며 메모리를 차지하던 문제와, 파일을 읽다 오류가 나던 라이브러리를 교체해 해결했습니다."
      ],
      [
       "알림에서 화면으로 바로",
       "알림톡이나 푸시를 누르면 체크리스트, 복장 등록, 주행 결과 화면이 바로 열리게 했습니다."
      ]
     ]
    }
   ],
   "client": "모시러",
   "thumb": {
    "big": "Web <span class=\"to\">↔</span> Native",
    "small": "카메라 · 갤러리 · 파일 · 녹음 · 센서"
   },
   "tech": [
    "reactnative"
   ]
  },
  {
   "id": "admin",
   "no": "A11",
   "tags": [
    "app"
   ],
   "title": "Next.js 운영 어드민",
   "short": "분석 대시보드 · 정산 · 운영자 채팅 · 알림",
   "org": "모시러",
   "period": "2025.08 – 11",
   "role": "운영 어드민",
   "stack": "Next.js 15 · Node.js",
   "status": "개발·내부 테스트 완료 · 운영 반영 예정",
   "pending": true,
   "blocks": [
    {
     "type": "p",
     "text": "Next.js 15로 만든 운영 어드민에서 분석 대시보드, 정산, 운영자용 채팅, 알림 화면을 만들었습니다."
    },
    {
     "type": "points",
     "items": [
      [
       "분석 대시보드",
       "운행·매칭·고객 유입·상담·매출·현금흐름 분석 화면을 만들고, 기사와 고객이 얼마나 잘 맞는지 계산하는 매칭 점수를 구현했습니다."
      ],
      [
       "운영자 채팅",
       "운행이 생기면 채팅방을 자동으로 만들고, 이미지 붙여 넣기, 전송 실패 메시지 다시 보내기 같은 운영자에게 필요한 기능을 붙였습니다."
      ],
      [
       "알림과 시간대",
       "운행 5분 전 자동 푸시와 알림함을 만들고, 서버·DB·화면의 시간을 한국 시간 기준으로 통일했습니다."
      ]
     ]
    }
   ],
   "client": "모시러",
   "thumb": {
    "big": "Next.js 15",
    "small": "대시보드 · 정산 · 운영자 채팅 · 알림"
   },
   "tech": [
    "nextjs",
    "nodejs"
   ]
  }
 ],
 "tech": {
  "java": [
   "Java",
   "java"
  ],
  "spring": [
   "Spring",
   "spring"
  ],
  "springboot": [
   "Spring Boot",
   "springboot"
  ],
  "springbatch": [
   "Spring Batch",
   "spring"
  ],
  "mybatis": [
   "MyBatis",
   null
  ],
  "jpa": [
   "JPA",
   null
  ],
  "nodejs": [
   "Node.js",
   "nodejs"
  ],
  "express": [
   "Express",
   "express"
  ],
  "nestjs": [
   "NestJS",
   "nestjs"
  ],
  "python": [
   "Python",
   "python"
  ],
  "opencv": [
   "OpenCV",
   "opencv"
  ],
  "oracle": [
   "Oracle",
   "oracle"
  ],
  "mssql": [
   "MSSQL",
   "mssql"
  ],
  "mysql": [
   "MySQL",
   "mysql"
  ],
  "plsql": [
   "PL/SQL",
   null
  ],
  "mongodb": [
   "MongoDB",
   "mongodb"
  ],
  "flyway": [
   "Flyway",
   "flyway"
  ],
  "sqlite": [
   "SQLite",
   "sqlite"
  ],
  "redis": [
   "Redis",
   "redis"
  ],
  "nextjs": [
   "Next.js",
   "nextjs"
  ],
  "react": [
   "React",
   "react"
  ],
  "jsp": [
   "JSP",
   null
  ],
  "reactnative": [
   "React Native",
   "reactnative"
  ],
  "electron": [
   "Electron",
   "electron"
  ],
  "eks": [
   "Amazon EKS",
   "eks"
  ],
  "kubernetes": [
   "Kubernetes",
   "kubernetes"
  ],
  "jenkins": [
   "Jenkins",
   "jenkins"
  ],
  "lambda": [
   "AWS Lambda",
   "lambda"
  ],
  "git": [
   "Git",
   "git"
  ],
  "azureblob": [
   "Azure Blob",
   "azure"
  ],
  "socketio": [
   "Socket.io",
   "socketio"
  ],
  "webhook": [
   "Webhook",
   null
  ],
  "kakao": [
   "카카오 알림톡·상담톡",
   "kakaotalk"
  ],
  "slack": [
   "Slack",
   "slack"
  ],
  "netty": [
   "Netty",
   null
  ],
  "ocr": [
   "OCR",
   null
  ],
  "workers": [
   "Worker Threads",
   "nodejs"
  ],
  "uplot": [
   "uPlot",
   null
  ],
  "sqltuning":["SQL 튜닝",null],"explain":["EXPLAIN ANALYZE",null],"window":["Window Function",null],"migration":["Data Migration",null],"serveractions":["Server Actions","nextjs"],"rbac":["RBAC",null],"barker":["Barker Notation",null],"rangelock":["Range Lock",null],"push":["Push Notification",null],"requests":["requests","python"],
  "exceljs": [
   "ExcelJS",
   null
  ]
 }
};
