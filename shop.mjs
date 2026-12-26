import { readFileSync, writeFileSync } from 'node:fs';
import { head, nav, footer, savePage } from './render.mjs';

const item = {
  name: '큰 붕어빵 기계',
  type: '태양산업 · 업소용 전기식',
  gifts: ['반죽 5kg', '팥앙금 3kg'],
  source: 'https://smartstore.naver.com/powermall/products/5843341707'
};
const photo = (file, type) => 'data:image/'+type+';base64,'+readFileSync('assets/'+file).toString('base64');
const machine = photo('machine.webp','webp');
const pack = photo('machine.jpg','jpeg');
const label = (y,size,text,fill='#312119',weight=700) =>
  `<text x="500" y="${y}" text-anchor="middle" font-family="Pretendard, Malgun Gothic, Apple SD Gothic Neo, sans-serif" font-weight="${weight}" font-size="${size}" fill="${fill}">${text}</text>`;
const art = (height, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 ${height}" width="1000" height="${height}"><rect width="1000" height="${height}" fill="#fff5e2"/>${body}</svg>`;
const title = label(115,38,item.type,'#93441c')+label(234,100,item.name);
const product = `<image href="${machine}" x="70" y="266" width="860" height="860" style="mix-blend-mode:multiply"/>`;
writeFileSync('assets/cover.svg',art(1000,title+product.replace('y="266" width="860" height="860"','y="239" width="760" height="760"').replace('x="70"','x="120"')));
writeFileSync('assets/detail.svg',art(2500,title+product+
  `<rect y="1120" width="1000" height="810" fill="#49251d"/>`+
  label(1240,38,'기계 구매 시 사은품 선택','#ffce8d')+
  label(1340,64,item.gifts.join(' + '),'white')+
  `<svg x="260" y="1390" width="480" height="420" viewBox="625 75 310 295"><image width="1000" height="1000" href="${pack}"/></svg>`+
  label(1870,36,'주문할 때 사은품을 받을지 선택해 주세요.','white',500)+
  label(2070,60,'주문 전 확인할 사항')+
  label(2180,40,'사은품 선택 후 기계 옵션을 확인하세요.','#49251d',500)+
  label(2250,40,'조리도구와 보온 진열대는 추가 옵션입니다.','#49251d',500)+
  `<path d="M90 2330H910" stroke="#b79675"/>`+
  label(2420,36,'국내산   ·   전기식   ·   택배 무료배송','#93441c')));
export const sampleLink = '<a class="thinking-item" href="shop.html"><span class="thinking-project">상품 디자인</span><div><h3>큰 붕어빵 기계</h3><p>대표 이미지와 상세페이지 시안</p></div></a>';
savePage('shop.html',head('큰 붕어빵 기계','상품 대표 이미지와 상세페이지 디자인 시안')+nav()+`
<main id="main" class="wrap">
<section style="padding:clamp(32px,6vw,84px) 0;max-width:880px;margin:auto;line-height:1.75;word-break:keep-all">
<p>상품 디자인 · 개인 시안</p>
<h1>큰 붕어빵 기계</h1>
<p>작은 썸네일에서도 빵틀과 조작부가 보이도록 기계 사진 한 장을 크게 썼습니다. 상세페이지에서는 반죽과 팥앙금의 용량을 사진 위에 표시하고, 주문할 때 사은품을 선택해야 한다는 점을 바로 아래에 적었습니다.</p>
<p><a href="${item.source}">상품 정보와 사진 출처 · 한국기계피에스엠사업부 스마트스토어</a></p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:28px;margin:40px 0">
${[['cover','대표 이미지','업소용 전기식 큰 붕어빵 기계'],['detail','상세페이지','큰 붕어빵 기계와 선택 사은품 '+item.gifts.join(' 및 ')+'. 조리도구와 보온 진열대는 추가 옵션입니다.']].map(([file,title,alt])=>`<figure style="margin:0"><figcaption><a href="assets/${file}.svg">${title} 원본 보기</a></figcaption><a href="assets/${file}.svg"><img style="width:100%;display:block;margin-top:12px" src="assets/${file}.svg" alt="${alt}"></a></figure>`).join('')}
</div>
<h2>상품 정보가 바뀌면</h2>
<p>상품명과 사은품 정보를 한 곳에서 관리하고 두 시안을 함께 생성하도록 구성했습니다. 상품명과 세부 사양에 표시된 구 수가 달라, 판매자 확인 전까지는 해당 숫자를 제외했습니다.</p>
</section></main>`+footer()+'</body></html>');
