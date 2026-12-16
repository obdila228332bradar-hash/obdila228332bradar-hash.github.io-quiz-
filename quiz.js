var cur = 1, totalSteps = 4;
var state = { type: 'Single-Family Home', budget: 250000, time: 'Within 30 days' };
function get(id) { return document.getElementById(id); }

document.querySelectorAll('.opt').forEach(function(btn) {
  btn.onclick = function() {
    var parent = btn.parentElement;
    parent.querySelectorAll('.opt').forEach(function(b) { b.classList.remove('sel'); });
    btn.classList.add('sel');
    var k = btn.getAttribute('data-k');
    var v = btn.getAttribute('data-v');
    state[k] = (k === 'budget') ? parseFloat(v) : v;
  };
});

function renderStep() {
  document.querySelectorAll('.step').forEach(function(s) { s.classList.remove('active'); });
  document.querySelector('.step[data-step="' + cur + '"]').classList.add('active');

  var pct = Math.round((cur / totalSteps) * 100);
  get('stepTxt').textContent = 'Step ' + cur + ' of ' + totalSteps;
  get('pctTxt').textContent = pct + '% Complete';
  get('pFill').style.width = pct + '%';

  get('prevBtn').style.visibility = (cur === 1) ? 'hidden' : 'visible';
  get('navBar').style.display = (cur === totalSteps) ? 'none' : 'flex';

  if (cur === totalSteps) {
    var loan = state.budget * 0.8;
    var r = 0.065 / 12;
    var n = 360;
    var monthly = (loan * r) / (1 - Math.pow(1 + r, -n));
    get('monthlyOut').textContent = '$' + Math.round(monthly).toLocaleString('en-US') + ' / mo';
    get('summaryOut').textContent = state.type + ' • Timeline: ' + state.time;
  }
}

get('nextBtn').onclick = function() {
  if (cur < totalSteps) { cur++; renderStep(); }
};

get('prevBtn').onclick = function() {
  if (cur > 1) { cur--; renderStep(); }
};

get('submitLead').onclick = function() {
  if (get('leadEmail').value.indexOf('@') === -1) return;
  get('leadForm').style.display = 'none';
  get('leadDone').style.display = 'block';
};
