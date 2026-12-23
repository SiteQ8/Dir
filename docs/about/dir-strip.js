// A defense is switched off or on, and the second strip shows what reaches the plant then. Each of the four attacks is stopped by one of the two defenses,
// and the readings for both cases were worked out by the range's own engine when the page was printed.
(function () {
  'use strict';
  var box = document.querySelector('.use'), say = document.querySelector('.say'); if (!box || !say) return;
  var keys = [].slice.call(box.querySelectorAll('input')), parts = [].slice.call(document.querySelectorAll('#after>li')), sums = box.getAttribute('data-sums').split('|'), words = say.getAttribute('data-say').split('|'), sum = box.querySelector('.sum b');
  function show() {
    var on = keys.filter(function (k) { return k.checked; }).map(function (k) { return k.value; });
    parts.forEach(function (li) {
      var held = on.indexOf(li.getAttribute('data-by')) >= 0; li.classList.toggle('safe', held);
      [].forEach.call(li.querySelectorAll('.held'), function (n) { n.hidden = !held; }); [].forEach.call(li.querySelectorAll('.hit'), function (n) { n.hidden = held; });
    });
    sum.textContent = sums[on.length]; say.textContent = words[on.length];
  }
  keys.forEach(function (k) { k.disabled = false; k.checked = true; k.addEventListener('change', show); });
})();
