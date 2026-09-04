var READ_URL = 'https://jdy.dingdanduo.net/bixu-read/index.php';
var CONTENT_WIDGET = '_widget_17860000000001';
var BUTTON_WIDGET = '_widget_17860000000002';
var RETURN_WIDGET = '_widget_17860000000003';

function unwrap(value) {
  if (value === undefined || value === null) return '';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return value;
  if (Array.isArray(value)) return value.map(unwrap).filter(Boolean).join(',');
  if (typeof value === 'object') {
    if (value.value !== undefined) return unwrap(value.value);
    if (value.name !== undefined) return unwrap(value.name);
    if (value.text !== undefined) return unwrap(value.text);
  }
  return String(value);
}

function triggerValue(id) {
  try { return triggerConf && triggerConf[id] !== undefined ? unwrap(triggerConf[id]) : ''; } catch (_) { return ''; }
}

var content = String(triggerValue(CONTENT_WIDGET));
var button = String(triggerValue(BUTTON_WIDGET) || '已阅读');

return new Promise(function (resolve) {
  var done = false;
  function finish(value) {
    if (done) return;
    done = true;
    try { $g.utils.closeModal(); } catch (_) {}
    var result = {};
    result[RETURN_WIDGET] = value || '';
    resolve(result);
  }
  $g.ui.onmessage = function (message) {
    if (!message || message.type !== 'markdown-modal-confirm') return;
    finish(message.value === 'pass' ? 'pass' : '');
  };
  try {
    $g.utils.openModal({title: '阅读确认', url: READ_URL + '?content=' + encodeURIComponent(content) + '&button=' + encodeURIComponent(button) + '&_t=' + Date.now()});
  } catch (_) { finish(''); }
});
