// 상단 메뉴에 신청 버튼을 넣고, 누르면 Airtable 신청 폼을 작은 새 창으로 연다.
// 제출하면 폼의 Redirect to URL 설정에 따라 done.html로 이동하고 창이 닫힌다.
(() => {
  const FORM = "https://airtable.com/appohmbDzMNFDPqkG/pagJLf93Vz9WDQeXO/form";
  const menu = document.querySelector(".top span");
  if (!menu) return;

  const open = document.createElement("button");
  open.type = "button";
  open.className = "apply-btn";
  open.textContent = "관심있는 놀이동산 신청하기";
  menu.append(open);

  open.addEventListener("click", () => {
    const w = 560, h = Math.min(760, screen.availHeight - 80);
    const left = Math.max(0, Math.round(screenX + (outerWidth - w) / 2));
    const popup = window.open(FORM, "apply", `popup,width=${w},height=${h},left=${left},top=${screenY + 40}`);
    // 새 창이 차단되면 현재 창에서 연다.
    if (popup) popup.focus(); else location.href = FORM;
  });
})();
