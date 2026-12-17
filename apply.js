// 상단 메뉴에 신청 버튼을 넣고, 누르면 Airtable 신청 폼을 작은 새 창으로 연다.
(() => {
  const FORM = "https://airtable.com/appohmbDzMNFDPqkG/pagJLf93Vz9WDQeXO/form";
  const menu = document.querySelector(".top span");
  if (!menu) return;

  const shop = document.createElement("a");
  shop.href = "guide.html";
  shop.textContent = "가이드북";
  menu.append(shop);

  const open = document.createElement("button");
  open.type = "button";
  open.className = "apply-btn";
  open.textContent = "이런 것도 알려주세요!";
  menu.append(open);

  // 방문 예정일(2026-12-23)이 지나면 지난 정보임을 알린다.
  if (Date.now() > Date.parse("2026-12-24T00:00:00+09:00")) {
    const notice = document.createElement("p");
    notice.className = "expired";
    notice.style.cssText = "margin:0;padding:8px 16px;background:#fff3cd;color:#5c4400;text-align:center";
    notice.textContent = "2026년 12월 22~23일 방문을 준비하며 쓴 글입니다. 운영시간과 할인은 지금과 다를 수 있습니다.";
    document.querySelector(".top").after(notice);
  }

  open.addEventListener("click", () => {
    const w = 720, h = Math.min(700, screen.availHeight - 80);
    const left = Math.max(0, Math.round(screenX + (outerWidth - w) / 2));
    const popup = window.open(FORM, "apply", `popup,width=${w},height=${h},left=${left},top=${screenY + 40}`);
    // 새 창이 차단되면 현재 창에서 연다.
    if (popup) popup.focus(); else location.href = FORM;
  });
})();
