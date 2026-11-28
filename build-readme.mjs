import fs from 'node:fs';
const t=(x,y,s,c='body')=>`<text x="${x}" y="${y}" class="${c}">${s}</text>`;
const image=(file,x,y,w,h)=>`<image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" href="data:image/${file.endsWith('.png')?'png':'jpeg'};base64,${fs.readFileSync(file).toString('base64')}"/>`;
const panel=(x,bg,desktop,mobile)=>`<rect x="${x}" y="151" width="264" height="220" rx="12" fill="${bg}"/>${image(desktop,x+12,173,220,172)}<rect x="${x+183}" y="209" width="69" height="151" rx="8" fill="#fff" stroke="#d3dbd5"/>${image(mobile,x+187,214,61,141)}`;
fs.writeFileSync('assets/readme/profile.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700" viewBox="0 0 900 700" role="img" aria-labelledby="title desc"><title id="title">문재민 포트폴리오</title><desc id="desc">Omagotchi, Voice Tale와 Image Tale, 숲지기의 웹과 모바일 화면, 담당 역할, 수상과 학력</desc><style>text{font-family:Pretendard,'Noto Sans KR','Malgun Gothic',sans-serif;fill:#243d36}.name{font-size:36px;font-weight:700}.body{font-size:18px;fill:#435e55}.muted{font-size:16px;fill:#536b62}.project{font-size:23px;font-weight:650}.label{font-size:17px;font-weight:600}</style><rect width="900" height="700" rx="16" fill="#fafbf8"/>${t(36,59,'문재민','name')}${t(184,56,'m00n · 귀뚜라미보일러','muted')}${t(36,103,'사용 흐름을 설계하고 화면으로 구현합니다.')}
${panel(36,'#e0eddd','assets/omagotchi/live/desktop-home.jpg','assets/omagotchi/live/mobile-home.jpg')}
${panel(318,'#e5ece6','assets/tale/current/kiosk-player.jpg','assets/tale/current/mobile-books.jpg')}
${panel(600,'#e8ecdf','assets/supjigi/current/2026-11-29/pc-home.jpg','assets/supjigi/current/2026-11-29/mobile-home.jpg')}
${t(36,407,'Omagotchi','project')}${t(36,444,'반응형 UI','body')}${t(36,470,'공통 컴포넌트 설계·구현','body')}
${t(318,407,'Voice Tale ×','project')}${t(318,435,'Image Tale','project')}${t(318,470,'모바일·Raspberry Pi UI','body')}
${t(600,407,'숲지기','project')}${t(600,444,'실제 피드백 반영','body')}${t(600,470,'탐색·계산 흐름 개선','body')}
<path d="M36 508H864" stroke="#d6e0d7"/>${t(36,545,'수상','label')}${t(108,545,'GIST AI&amp;IoT 메이커톤 우수상 · 2026.11','body')}
${t(36,584,'학력','label')}${t(108,584,'조선대학교 재학·졸업예정 · 2021.03 ~','body')}${t(108,611,'취업계 가능','muted')}
${t(36,662,'mjm3204@naver.com','muted')}${t(485,662,'kitturamiboiler.github.io/portfolio/','muted')}</svg>`);
