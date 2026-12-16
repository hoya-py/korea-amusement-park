// 상단 메뉴에 신청 버튼을 넣고, 누르면 Airtable 신청 폼을 팝업으로 띄운다.
(() => {
  const FORM = "appohmbDzMNFDPqkG/pagJLf93Vz9WDQeXO/form";
  const menu = document.querySelector(".top span");
  if (!menu) return;

  const open = document.createElement("button");
  open.type = "button";
  open.className = "apply-btn";
  open.textContent = "관심있는 놀이동산 신청하기";
  menu.append(open);

  const dialog = document.createElement("dialog");
  dialog.className = "apply";
  dialog.setAttribute("aria-label", "관심있는 놀이동산 신청하기");
  dialog.innerHTML =
    '<div class="apply-head"><strong>관심있는 놀이동산 신청하기</strong>' +
    '<button type="button" aria-label="닫기">✕</button></div>' +
    '<iframe title="놀이동산 신청 폼"></iframe>' +
    `<p>폼이 안 보이면 <a href="https://airtable.com/${FORM}" target="_blank" rel="noopener">새 창에서 열기</a></p>`;
  document.body.append(dialog);

  const frame = dialog.querySelector("iframe");
  open.addEventListener("click", () => {
    // 열 때마다 새로 불러온다. 폼 설정 변경이 바로 보이고, 제출 뒤에도 다시 신청할 수 있다.
    frame.src = `https://airtable.com/embed/${FORM}`;
    dialog.showModal();
  });
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
})();
