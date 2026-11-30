/* API na Prática: exercícios de múltipla escolha dentro de cada módulo.
   Fluxo: clicar em Exercício abre o painel no fim do módulo, mostra uma questão por vez,
   corrige na hora, avança para a próxima questão da mesma aula e termina com um resumo. */
(function () {
  'use strict';

  var DATA = window.QUIZZES || {};
  var LETTERS = ['A', 'B', 'C', 'D'];
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var panels = [];

  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  // Texto entre crases vira <code>
  function fill(node, text) {
    String(text).split('`').forEach(function (part, i) {
      if (!part) return;
      if (i % 2 === 1) node.appendChild(make('code', '', part));
      else node.appendChild(document.createTextNode(part));
    });
    return node;
  }

  function scrollTo(p, block) {
    if (p.el.scrollIntoView) p.el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: block });
  }

  /* Pips: vazio = não respondida, cheio = atual, verde = certa, vermelho = errada */
  function buildPips(s) {
    var ol = make('ol', 'pips');
    ol.setAttribute('aria-label', 'Progresso do exercício');
    s.qs.forEach(function (q, i) {
      var st = 'empty';
      if (s.answers[i] !== null) st = s.answers[i] === q.c ? 'correct' : 'wrong';
      else if (i === s.idx && s.phase !== 'summary') st = 'current';
      var label = { empty: 'ainda não respondida', current: 'questão atual', correct: 'acertou', wrong: 'errou' }[st];
      var li = make('li', 'pip');
      li.setAttribute('data-state', st);
      li.appendChild(make('span', 'sr-only', 'Questão ' + (i + 1) + ': ' + label));
      ol.appendChild(li);
    });
    return ol;
  }

  function buildHead(p) {
    var s = p.state;
    var h = make('div', 'quiz-head');
    h.appendChild(make('span', 'quiz-stamp', s.stamp));
    h.appendChild(make('h4', '', s.title));
    var close = make('button', 'btn quiz-close', 'Fechar exercício');
    close.type = 'button';
    close.addEventListener('click', function () { closePanel(p, true); });
    h.appendChild(close);
    return h;
  }

  function renderQuestion(p, afterNext) {
    var s = p.state;
    var q = s.qs[s.idx];
    p.body.textContent = '';
    p.body.appendChild(buildHead(p));

    var prog = make('div', 'quiz-progress');
    p.ui.prog = prog;
    p.ui.pips = null;
    if (s.qs.length > 1) {
      prog.appendChild(make('span', 'quiz-count', 'Questão ' + (s.idx + 1) + ' de ' + s.qs.length));
      p.ui.pips = buildPips(s);
      prog.appendChild(p.ui.pips);
    }
    p.body.appendChild(prog);

    if (q.lesson) p.body.appendChild(make('p', 'quiz-lesson', 'Aula ' + q.lesson));

    var qid = 'quiz-' + p.n + '-q';
    var qEl = fill(make('p', 'quiz-q'), q.q);
    qEl.id = qid;
    qEl.tabIndex = -1;
    p.body.appendChild(qEl);

    var opts = make('div', 'quiz-opts');
    opts.setAttribute('role', 'group');
    opts.setAttribute('aria-labelledby', qid);
    p.ui.opts = [];
    q.o.forEach(function (text, i) {
      var b = make('button', 'opt');
      b.type = 'button';
      b.appendChild(make('span', 'opt-letter', LETTERS[i]));
      b.appendChild(fill(make('span', 'opt-text'), text));
      b.addEventListener('click', function () { answer(p, i); });
      p.ui.opts.push(b);
      opts.appendChild(b);
    });
    p.body.appendChild(opts);

    var fb = make('div', 'quiz-feedback');
    fb.setAttribute('aria-live', 'polite');
    p.ui.fb = fb;
    p.body.appendChild(fb);

    var last = s.idx === s.qs.length - 1;
    var next = make('button', 'btn btn-primary quiz-next', last ? 'Ver resumo' : 'Próxima questão');
    next.type = 'button';
    next.hidden = true;
    next.addEventListener('click', function () {
      if (s.idx < s.qs.length - 1) {
        s.idx += 1;
        s.phase = 'question';
        renderQuestion(p, true);
      } else {
        s.phase = 'summary';
        renderSummary(p);
      }
    });
    p.ui.next = next;
    var actions = make('div', 'quiz-actions');
    actions.appendChild(next);
    p.body.appendChild(actions);

    qEl.focus({ preventScroll: true });
    if (afterNext) scrollTo(p, 'nearest');
  }

  function answer(p, i) {
    var s = p.state;
    if (s.phase !== 'question') return;
    var q = s.qs[s.idx];
    var ok = i === q.c;
    s.phase = 'answered';
    s.answers[s.idx] = i;

    p.ui.opts.forEach(function (b, k) {
      b.classList.add('is-locked');
      b.setAttribute('aria-disabled', 'true');
      if (k === q.c) {
        b.classList.add('is-correct');
        b.appendChild(make('span', 'opt-mark', ok ? 'Sua resposta, certa' : 'Resposta certa'));
      }
      if (k === i && !ok) {
        b.classList.add('is-wrong');
        b.appendChild(make('span', 'opt-mark', 'Sua resposta'));
      }
    });

    var fb = p.ui.fb;
    fb.className = 'quiz-feedback ' + (ok ? 'is-correct' : 'is-wrong');
    fb.textContent = '';
    fb.appendChild(make('strong', '', ok ? 'Certo! ' : 'Errado. '));
    if (!ok) fb.appendChild(document.createTextNode('A resposta certa é a ' + LETTERS[q.c] + '. '));
    if (q.e) fb.appendChild(fill(make('span'), q.e));

    if (p.ui.pips) {
      var np = buildPips(s);
      p.ui.prog.replaceChild(np, p.ui.pips);
      p.ui.pips = np;
    }
    p.ui.next.hidden = false;
    scrollTo(p, 'nearest');
  }

  function setScore(trigger, right, total) {
    var sc = trigger.querySelector('.score');
    if (!sc) {
      sc = make('span', 'score');
      trigger.appendChild(sc);
    }
    sc.textContent = right + '/' + total;
    trigger.setAttribute('aria-label', trigger.firstChild.textContent + ', último resultado: ' + right + ' de ' + total);
  }

  function renderSummary(p) {
    var s = p.state;
    var total = s.qs.length;
    var right = s.qs.filter(function (q, i) { return s.answers[i] === q.c; }).length;
    p.body.textContent = '';
    p.body.appendChild(buildHead(p));
    p.body.appendChild(make('h5', 'quiz-sumtitle', 'Resumo do exercício'));

    var score = make('p', 'quiz-score', 'Você acertou ' + right + ' de ' + total + (total === 1 ? ' questão.' : ' questões.'));
    score.tabIndex = -1;
    p.body.appendChild(score);

    if (total > 1) {
      var prog = make('div', 'quiz-progress');
      prog.appendChild(buildPips(s));
      p.body.appendChild(prog);
    }

    var ol = make('ol', 'quiz-review');
    s.qs.forEach(function (q, i) {
      var chosen = s.answers[i];
      var ok = chosen === q.c;
      var li = make('li', ok ? 'is-correct' : 'is-wrong');
      li.appendChild(make('p', 'review-status', 'Questão ' + (i + 1) + (q.lesson ? ' (aula ' + q.lesson + ')' : '') + ': ' + (ok ? 'acertou' : 'errou')));
      li.appendChild(fill(make('p', 'review-q'), q.q));

      var mine = make('p', 'review-ans');
      mine.appendChild(make('strong', '', 'Sua resposta: '));
      mine.appendChild(fill(make('span'), LETTERS[chosen] + ') ' + q.o[chosen]));
      li.appendChild(mine);

      if (!ok) {
        var good = make('p', 'review-ans');
        good.appendChild(make('strong', '', 'Resposta certa: '));
        good.appendChild(fill(make('span'), LETTERS[q.c] + ') ' + q.o[q.c]));
        li.appendChild(good);
      }
      if (q.e) li.appendChild(fill(make('p', 'review-why'), q.e));
      ol.appendChild(li);
    });
    p.body.appendChild(ol);

    var actions = make('div', 'quiz-actions');
    var again = make('button', 'btn btn-primary', 'Refazer exercício');
    again.type = 'button';
    again.addEventListener('click', function () {
      s.idx = 0;
      s.phase = 'question';
      s.answers = s.qs.map(function () { return null; });
      renderQuestion(p, true);
    });
    var close = make('button', 'btn', 'Fechar exercício');
    close.type = 'button';
    close.addEventListener('click', function () { closePanel(p, true); });
    actions.appendChild(again);
    actions.appendChild(close);
    p.body.appendChild(actions);

    setScore(p.trigger, right, total);
    score.focus({ preventScroll: true });
    scrollTo(p, 'nearest');
  }

  /* Resumo e glossário do módulo */
  function renderGuide(p) {
    var g = window.RESUMOS[p.n];
    p.body.textContent = '';
    p.body.appendChild(buildHead(p));

    var t1 = make('h5', 'guide-title', 'Resumo');
    t1.tabIndex = -1;
    p.body.appendChild(t1);
    var ul = make('ul', 'guide-list');
    g.resumo.forEach(function (t) { ul.appendChild(fill(make('li'), t)); });
    p.body.appendChild(ul);

    p.body.appendChild(make('h5', 'guide-title', 'Glossário'));
    var dl = make('dl', 'gloss');
    g.glossario.forEach(function (par) {
      var row = make('div');
      row.appendChild(fill(make('dt'), par[0]));
      row.appendChild(fill(make('dd'), par[1]));
      dl.appendChild(row);
    });
    p.body.appendChild(dl);

    var actions = make('div', 'quiz-actions');
    var quiz = p.triggers.filter(function (t) { return t.getAttribute('data-quiz') === 'modulo-' + p.n; })[0];
    if (quiz) {
      var go = make('button', 'btn btn-primary', 'Fazer o quiz do módulo');
      go.type = 'button';
      go.addEventListener('click', function () { openPanel(p, quiz); });
      actions.appendChild(go);
    }
    var close = make('button', 'btn', 'Fechar');
    close.type = 'button';
    close.addEventListener('click', function () { closePanel(p, true); });
    actions.appendChild(close);
    p.body.appendChild(actions);

    t1.focus({ preventScroll: true });
  }

  function closePanel(p, returnFocus) {
    p.el.classList.remove('is-open');
    p.el.setAttribute('inert', '');
    p.triggers.forEach(function (t) { t.setAttribute('aria-expanded', 'false'); });
    if (returnFocus && p.trigger) p.trigger.focus();
  }

  // Junta as questões de todas as aulas do módulo, na ordem das aulas
  function moduleQuestions(n) {
    var out = [];
    Object.keys(DATA)
      .filter(function (k) { return k.split('.')[0] === n; })
      .sort(function (a, b) { return parseInt(a.split('.')[1], 10) - parseInt(b.split('.')[1], 10); })
      .forEach(function (k) {
        DATA[k].forEach(function (q) { out.push({ q: q.q, o: q.o, c: q.c, e: q.e, lesson: k }); });
      });
    return out;
  }

  function openPanel(p, trigger) {
    var lesson = trigger.getAttribute('data-quiz');
    var isGuide = lesson === 'resumo';
    var isModule = lesson.indexOf('modulo') === 0;
    var qs = isGuide ? [] : (isModule ? moduleQuestions(p.n) : DATA[lesson]);
    var missing = isGuide ? !(window.RESUMOS && window.RESUMOS[p.n]) : (!qs || !qs.length);
    if (missing) {
      var msg = document.getElementById('soon-msg');
      if (msg) msg.textContent = 'Este exercício ainda será publicado.';
      return;
    }

    var wasOpen = p.el.classList.contains('is-open');
    if (wasOpen && p.state && p.state.lesson === lesson) {
      closePanel(p, true);
      return;
    }

    panels.forEach(function (o) {
      if (o !== p && o.el.classList.contains('is-open')) closePanel(o, false);
    });

    var stamp, title;
    if (isModule || isGuide) {
      stamp = 'Módulo ' + p.n;
      title = (isGuide ? 'Resumo e glossário: ' : 'Quiz do módulo: ') + p.el.closest('.unit').querySelector('.unit-head h3').textContent;
    } else {
      var heading = trigger.closest('.lesson').querySelector('h4').textContent;
      stamp = 'Aula ' + lesson;
      title = heading.replace(/^Aula\s+[\d.]+:\s*/, '');
    }
    p.trigger = trigger;
    p.ui = {};
    p.state = {
      lesson: lesson,
      stamp: stamp,
      title: title,
      qs: qs,
      idx: 0,
      answers: qs.map(function () { return null; }),
      phase: 'question'
    };
    p.triggers.forEach(function (t) { t.setAttribute('aria-expanded', t === trigger ? 'true' : 'false'); });

    p.el.removeAttribute('inert');
    p.el.classList.add('is-open');
    if (isGuide) renderGuide(p);
    else renderQuestion(p, false);

    if (wasOpen) {
      scrollTo(p, 'nearest');
    } else {
      window.setTimeout(function () { scrollTo(p, 'start'); }, reduce ? 0 : 150);
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('.quiz'), function (el) {
    var unit = el.closest('.unit');
    var p = {
      el: el,
      n: el.getAttribute('data-module'),
      body: el.querySelector('.quiz-body'),
      triggers: Array.prototype.slice.call(unit.querySelectorAll('.quiz-trigger')),
      state: null,
      trigger: null,
      ui: {}
    };
    p.triggers.forEach(function (t) {
      t.addEventListener('click', function () { openPanel(p, t); });
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closePanel(p, true);
    });
    panels.push(p);
  });
})();
