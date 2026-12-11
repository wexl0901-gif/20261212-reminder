// 파트 공통 스크립트: 복사 버튼 (.code-block 안의 <pre> 내용을 복사)
function copyCode(btn) {
  var pre = btn.closest('.code-block').querySelector('pre');
  navigator.clipboard.writeText(pre.innerText).then(function () {
    var old = btn.textContent; btn.textContent = '복사됨';
    setTimeout(function () { btn.textContent = old; }, 1200);
  });
}

// 탭: .tabs 안의 button[data-tab]이 같은 이름의 .tab-panel을 보여 주고,
// 활성 패널의 첫 <pre> 내용을 모형 화면의 입력 칸(.mock-input)에 채웁니다.
document.querySelectorAll('[data-tabgroup]').forEach(function (group) {
  var buttons = group.querySelectorAll('.tab-btn');
  var panels = group.querySelectorAll('.tab-panel');
  var input = group.querySelector('.tab-body > .mock .mock-input');   // 탭 위쪽에 공통 모형이 있을 때만
  function select(name) {
    buttons.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === name)); });
    panels.forEach(function (p) {
      var on = p.dataset.panel === name;
      p.hidden = !on;
      var pre = p.querySelector('.code-block pre');
      if (on && input && pre) input.textContent = pre.innerText;
    });
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { select(b.dataset.tab); }); });
  select(buttons[0].dataset.tab);
});

// 앱 화면 모형: 모형 바로 다음에 나오는 복사 블록의 프롬프트를 입력 칸에 채웁니다.
document.querySelectorAll('.app-mock').forEach(function (mock) {
  var input = mock.querySelector('.mock-input');
  var n = mock.nextElementSibling;
  while (n && !n.classList.contains('code-block')) n = n.nextElementSibling;
  if (input && n) input.textContent = n.querySelector('pre').innerText;
});
