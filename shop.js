// 블로그 글 화면에서 가이드북 판매를 알린다: 소개 카드와 떠다니는 말풍선.
(() => {
  const PRICE = "4,900원"; // guide.js 의 PRICE 와 같게 유지
  const el = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; };

  const card = title => el(`<aside class="shop-card">
    <a class="shop-cover" href="guide.html"><img src="images/guide/p01.jpg" alt="가이드북 「왜 월미도 마이랜드야?」 표지" loading="lazy"></a>
    <div><span class="shop-label">📘 가이드북 판매 · PDF 30쪽</span>
      <strong>${title}</strong>
      <ul><li>놀이시설 18종과 키 제한</li><li>상황별 코스 4가지</li><li>예산 계산표와 할인권 손익</li></ul>
      <p class="shop-price">${PRICE}</p>
      <a class="btn shop-cta" href="guide.html">가이드북 구매하러 가기 →</a></div></aside>`);

  const main = document.querySelector("main");
  if (!main) return;
  const title = "왜 월미도 마이랜드야?<br>하루 코스를 한 권에";
  if (document.querySelector(".banner")) main.prepend(card(title));
  else {
    const wolmi = document.getElementById("s6"); // 계획서의 월미도 항목
    if (wolmi) wolmi.after(card("월미도에 간다면, 이 한 권"));
    const pager = main.querySelector(".pager"); // 이전·다음 글 메뉴 위에 둔다
    if (pager) pager.before(card(title)); else main.append(card(title));
  }

  if (sessionStorage.getItem("shop-bubble-closed")) return;
  const bubble = el(`<aside class="shop-bubble" aria-label="가이드북 안내"><div class="shop-balloon">
    <a href="guide.html"><img src="images/guide/p01.jpg" alt="">
      <span><small>월미도 가기 전에 🎡</small><b>왜 월미도<br>마이랜드야?</b><strong>${PRICE}</strong><em>구경하기 →</em></span></a>
    <button type="button" aria-label="가이드북 안내 닫기">✕</button></div></aside>`);
  bubble.querySelector("button").addEventListener("click", () => {
    bubble.remove();
    document.body.classList.remove("has-shop-bubble");
    sessionStorage.setItem("shop-bubble-closed", "1");
  });
  document.body.append(bubble);
  document.body.classList.add("has-shop-bubble");
})();
