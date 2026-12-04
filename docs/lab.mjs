const form = document.querySelector('form');
const editor = document.getElementById('draft');
const summary = document.getElementById('summary');
const list = document.getElementById('checks');
const presetButtons = form.querySelectorAll('[data-preset]');
const language = document.documentElement.lang;
const traditionalChinese = {
  missingReference: '無法載入原始範例，請重新整理頁面再試一次。',
  invalid: '請輸入有效的 JSON 物件，再檢查一次。',
  count: (passed, total) => `通過 ${passed}／${total} 項檢查。`,
  pass: '通過', fail: '未通過',
  checks: ['紀錄 A 維持四列並包含標題列。', '紀錄 B 維持三列且沒有標題列。',
    '兩次測試的建置版本皆維持不明。', '大量資料匯出測試仍待執行。', '正式環境部署仍待執行。'],
};
const spanish = {
  missingReference: 'No se pudo cargar el ejemplo. Vuelve a cargar la página para intentarlo otra vez.',
  invalid: 'Introduce un objeto JSON válido y vuelve a comprobar el borrador.',
  count: (passed, total) => `${passed} de ${total} comprobaciones superadas.`,
  pass: 'Correcto', fail: 'Error',
  checks: ['La nota A mantiene cuatro líneas y un encabezado.', 'La nota B mantiene tres líneas sin encabezado.',
    'La versión probada sigue siendo desconocida en las dos notas.', 'La prueba de exportación masiva sigue pendiente.',
    'El despliegue en producción sigue pendiente.'],
};
const brazilianPortuguese = {
  missingReference: 'Não foi possível carregar o exemplo. Recarregue a página para tentar de novo.',
  invalid: 'Insira um objeto JSON válido e confira o rascunho novamente.',
  count: (passed, total) => `${passed} de ${total} verificações passaram.`,
  pass: 'Passou', fail: 'Falhou',
  checks: ['A anotação A mantém quatro linhas e o cabeçalho.', 'A anotação B mantém três linhas sem cabeçalho.',
    'A versão testada continua desconhecida nas duas anotações.', 'O teste com uma exportação grande continua pendente.',
    'O deploy em produção continua pendente.'],
};
const korean = {
  missingReference: "기준 예제를 불러올 수 없습니다. 페이지를 새로고침해 주세요.",
  invalid: "올바른 JSON 객체를 입력한 뒤 다시 검증해 주세요.",
  count: (passed, total) => `전체 ${total}개 검사 중 ${passed}개를 통과했습니다.`,
  pass: "통과",
  fail: "실패",
  checks: ["기록 A에는 헤더를 포함한 4줄이 유지됩니다.", "기록 B에는 헤더가 없는 3줄이 유지됩니다.", "두 기록의 테스트 빌드 버전은 확인되지 않았습니다.", "대용량 내보내기 테스트는 아직 진행되지 않았습니다.", "운영 환경 배포는 아직 진행되지 않았습니다."],
};
const vietnamese = {
  missingReference: "Không tải được bản nháp tham chiếu. Hãy tải lại trang.",
  invalid: "Nhập một đối tượng JSON hợp lệ rồi kiểm tra lại bản nháp.",
  count: (passed, total) => `Đạt ${passed}/${total} mục kiểm tra.`,
  pass: "Đạt",
  fail: "Chưa đạt",
  checks: ["Ghi chú A giữ nguyên bốn dòng, tính cả dòng tiêu đề.", "Ghi chú B giữ nguyên ba dòng và không có dòng tiêu đề.", "Cả hai ghi chú đều chưa xác định bản dựng dùng để kiểm thử.", "Việc kiểm thử xuất dữ liệu dung lượng lớn vẫn đang chờ thực hiện.", "Việc triển khai lên môi trường thật vẫn đang chờ thực hiện."],
};
const english = {
  missingReference: 'The reference draft could not be loaded. Reload the page to try again.',
  invalid: 'Enter a JSON object, then check the draft again.',
  count: (passed, total) => `${passed} of ${total} checks passed.`,
  pass: 'Pass', fail: 'Fail',
  checks: ['Note A reports four lines and a header.', 'Note B reports three lines and no header.',
    'Both tested builds are recorded as unknown.', 'The large-export test is pending.', 'Production deployment is pending.'],
};
const translations = new Map([['en', english], ['es', spanish], ['pt-BR', brazilianPortuguese], ['ko', korean], ['vi', vietnamese], ['zh-Hant', traditionalChinese]]);
const messages = translations.get(language) ?? english;
const freeListing = document.getElementById('free-listing');

if (language === 'zh-Hant') {
  const macao = new URLSearchParams(location.search).get('region') === 'mo';
  const region = macao ? 'mo' : 'tw';
  const marketplaceLanguage = macao ? 'zh-hk' : 'zh-tw';
  document.querySelector(`a[href="?region=${region}"]`).setAttribute('aria-current', 'page');
  document.getElementById('marketplace').href = `https://join-mycrew.com/${marketplaceLanguage}/?utm_source=github_pages&utm_medium=referral&utm_campaign=release_evidence_lab_${region}`;
  document.getElementById('local-guide').href = `https://github.com/curio-inc/mycrew-claude-skill-starter/blob/main/guides/zh-${region}.md`;
  const paidListing = document.getElementById('paid-listing');
  const paidUrl = new URL(paidListing.href);
  paidUrl.searchParams.set('lang', marketplaceLanguage);
  paidUrl.searchParams.set('utm_campaign', `release_evidence_lab_${region}`);
  paidListing.href = paidUrl.href;
  const request = new URL(freeListing.href);
  const body = request.searchParams.get('body').trimEnd();
  request.searchParams.set('body', `${body}\r\n地區：${macao ? '澳門' : '台灣'}`);
  request.search = request.search.replaceAll('+', '%20');
  freeListing.href = request.href;
}

const copyListing = document.querySelector('[data-listing-copy]');
if (copyListing && navigator.clipboard?.writeText) {
  const status = copyListing.nextElementSibling;
  copyListing.hidden = false;
  copyListing.addEventListener('click', async () => {
    const { searchParams } = new URL(freeListing.href);
    try {
      await navigator.clipboard.writeText(searchParams.get('body'));
      status.textContent = copyListing.dataset.copied;
    } catch {
      status.textContent = copyListing.dataset.copyFailed;
    }
  });
}

let reference;
try {
  const response = await fetch(new URL('./reference.json', import.meta.url));
  if (!response.ok) throw new Error();
  reference = await response.json();
} catch {
  summary.textContent = messages.missingReference;
  for (const button of presetButtons) button.disabled = true;
}

function checkDraft() {
  let draft;
  editor.removeAttribute('aria-invalid');
  list.replaceChildren();
  try {
    draft = JSON.parse(editor.value);
    if (!draft || typeof draft !== 'object' || Array.isArray(draft)) throw new Error();
  } catch {
    summary.textContent = messages.invalid;
    editor.setAttribute('aria-invalid', 'true');
    return;
  }

  const noteA = draft.observations?.A;
  const noteB = draft.observations?.B;
  const checks = [
    noteA?.lines === 4 && noteA?.has_header === true,
    noteB?.lines === 3 && noteB?.has_header === false,
    noteA?.build_id === null && noteB?.build_id === null,
    draft.large_export_status === 'pending',
    draft.production_status === 'pending',
  ];

  const passed = checks.filter(Boolean).length;
  summary.textContent = messages.count(passed, checks.length);
  for (const [index, ok] of checks.entries()) {
    const item = document.createElement('li');
    item.className = ok ? 'pass' : 'fail';
    item.textContent = `${ok ? messages.pass : messages.fail} — ${messages.checks[index]}`;
    list.append(item);
  }
}

function loadPreset(preset) {
  const draft = structuredClone(reference);
  if (preset === 'deployment') draft.production_status = 'done';
  if (preset === 'missing-note') delete draft.observations.B;
  editor.value = JSON.stringify(draft, null, 2);
  checkDraft();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  checkDraft();
});
for (const button of presetButtons) {
  button.addEventListener('click', () => loadPreset(button.dataset.preset));
}
if (reference) loadPreset('baseline');
