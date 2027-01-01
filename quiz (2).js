(function () {
  var idx = 0, score = 0, answers = [];
  var body = document.getElementById('quizBody');
  var progress = document.getElementById('progressBar');
  var counter = document.getElementById('qCounter');
  var scoreBox = document.getElementById('scoreBox');

  function render() {
    var q = QUIZ[idx];
    counter.textContent = 'السؤال ' + (idx + 1) + ' من ' + QUIZ.length;
    progress.style.width = ((idx) / QUIZ.length * 100) + '%';
    var letters = ['أ', 'ب', 'ج', 'د'];
    var html = '<div class="q-num">سؤال ' + (idx + 1) + '</div>' +
      '<div class="q-text">' + q.q + '</div><div class="options">';
    q.o.forEach(function (opt, i) {
      html += '<button class="option" data-i="' + i + '"><span class="key">' + letters[i] + '</span><span>' + opt + '</span></button>';
    });
    html += '</div><div class="explain" id="explain"></div>' +
      '<div class="quiz-foot"><span class="hint">اختاري إجابة واحدة</span>' +
      '<button class="btn btn-navy" id="nextBtn" style="display:none">السؤال التالي</button></div>';
    body.innerHTML = html;

    body.querySelectorAll('.option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var picked = +btn.dataset.i;
        var ok = picked === q.a;
        if (ok) score++;
        answers.push({ q: q.q, picked: picked, correct: q.a, ok: ok, e: q.e, opts: q.o });
        body.querySelectorAll('.option').forEach(function (b) {
          b.disabled = true;
          if (+b.dataset.i === q.a) b.classList.add('correct');
        });
        if (!ok) btn.classList.add('wrong');
        var ex = document.getElementById('explain');
        ex.classList.add('show');
        ex.innerHTML = '<b>' + (ok ? 'إجابة صحيحة.' : 'إجابة غير صحيحة. الإجابة الصحيحة: ' + letters[q.a] + '.') +
          '</b> ' + q.e;
        var nb = document.getElementById('nextBtn');
        nb.style.display = 'inline-flex';
        nb.textContent = (idx === QUIZ.length - 1) ? 'عرض النتيجة' : 'السؤال التالي';
        nb.addEventListener('click', next);
        nb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
  }

  function next() {
    idx++;
    if (idx < QUIZ.length) { render(); window.scrollTo({ top: body.offsetTop - 120, behavior: 'smooth' }); }
    else finish();
  }

  function finish() {
    progress.style.width = '100%';
    counter.textContent = 'انتهى الاختبار';
    var pct = Math.round(score / QUIZ.length * 100);
    var msg = pct >= 90 ? 'ممتاز — أداء المهارة عندك واضح.' :
              pct >= 75 ? 'جيد جدًا — راجعي الأخطاء الشائعة مرة واحدة.' :
              pct >= 50 ? 'مقبول — أعيدي قراءة الأداء الفني والخطوات التعليمية.' :
                          'تحتاج مراجعة — ابدئي بصفحة المهارة ثم أعيدي الاختبار.';
    var letters = ['أ', 'ب', 'ج', 'د'];
    var review = answers.map(function (a, i) {
      return '<div style="text-align:right;border-bottom:1px dashed var(--line);padding:14px 0">' +
        '<div style="font-family:Cairo,sans-serif;font-weight:700;color:var(--navy);font-size:15.5px;margin-bottom:6px">' +
        (i + 1) + '. ' + a.q + '</div>' +
        '<div style="font-size:14.5px;color:' + (a.ok ? '#1F7A5A' : '#A33B3B') + '">' +
        (a.ok ? '✓ إجابتك صحيحة: ' : '✕ إجابتك: ') + letters[a.picked] + ' — ' + a.opts[a.picked] + '</div>' +
        (a.ok ? '' : '<div style="font-size:14.5px;color:#1F7A5A">✓ الصحيحة: ' + letters[a.correct] + ' — ' + a.opts[a.correct] + '</div>') +
        '<div style="font-size:14px;color:var(--muted);margin-top:4px">' + a.e + '</div></div>';
    }).join('');
    body.innerHTML = '<div class="result"><div class="score">' + score + '<span> / ' + QUIZ.length + '</span></div>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<h3>' + msg + '</h3><p>نسبتك ' + pct + '٪ — راجعي الإجابات بالأسفل، ثم أعيدي الاختبار إذا احتجت.</p>' +
      '<button class="btn btn-gold" id="againBtn">إعادة الاختبار</button></div>' +
      '<div style="margin-top:26px"><h3 style="font-family:Cairo,sans-serif;color:var(--navy);font-size:19px;margin-bottom:6px">مراجعة الإجابات</h3>' + review + '</div>';
    document.getElementById('againBtn').addEventListener('click', function () {
      idx = 0; score = 0; answers = []; render();
    });
    window.scrollTo({ top: body.offsetTop - 120, behavior: 'smooth' });
  }

  render();
})();
