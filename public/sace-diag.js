(() => {
  const root = document.getElementById("sace-diag");
  const cfg = window.SACE_DIAG;
  if (!root || !cfg) return;

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const safeHref = (raw) => {
    try {
      const url = new URL(raw, window.location.origin);
      if (url.protocol !== "https:" && url.origin !== window.location.origin) return "#";
      return esc(url.href);
    } catch {
      return "#";
    }
  };

  const stages = Array.isArray(cfg.stages) ? cfg.stages : [];
  const answers = {};
  let current = 0;

  function renderIntro() {
    root.innerHTML = `
      <div class="sace-diag-head">
        <p class="sace-eyebrow">SELF-CHECK · خودارزیابی کوتاه</p>
        <h2>${esc(cfg.title)}</h2>
        <p>${esc(cfg.intro)}</p>
        <p class="sace-note">این ابزار فقط نقطه شروع پیشنهادی می‌دهد؛ آزمون استاندارد CEFR یا گواهی سطح زبان نیست.</p>
        <div class="sace-actions"><button type="button" class="sace-btn" id="sace-start">شروع خودارزیابی</button></div>
      </div>`;
    root.querySelector("#sace-start").addEventListener("click", () => {
      current = 0;
      Object.keys(answers).forEach(key => delete answers[key]);
      renderQuestion();
    });
  }

  function renderQuestion() {
    const stage = stages[current];
    if (!stage) return renderResult();

    const stageKey = stage.num || String(current + 1);
    const questionIndex = Object.keys(answers).filter(key => key.startsWith(stageKey + ":")).length;
    const item = stage.qs[questionIndex];

    root.innerHTML = `
      <div class="sace-diag-head">
        <p class="sace-eyebrow">MODULE ${String(current + 1).padStart(2, "0")} / ${stages.length}</p>
        <h2>${esc(stage.title)}</h2>
        <p class="sace-note">پرسش ${questionIndex + 1} از ${stage.qs.length}</p>
        <div class="sace-progress"><span style="width:${Math.round((Object.keys(answers).length / stages.reduce((n, s) => n + s.qs.length, 0)) * 100)}%"></span></div>
      </div>
      <div class="sace-q">
        <h3 tabindex="-1">${esc(item.q)}</h3>
        <div class="sace-options" role="group" aria-label="گزینه‌های پاسخ">
          ${item.opts.map((option, index) => `<button type="button" class="sace-option" data-answer="${index}" aria-pressed="false">${esc(option)}</button>`).join("")}
        </div>
        <div class="sace-actions">
          <button type="button" class="sace-btn" id="sace-next" disabled>ثبت و ادامه</button>
          <button type="button" class="sace-btn secondary" id="sace-skip">رد کردن</button>
        </div>
      </div>`;

    let selected = null;
    root.querySelectorAll("[data-answer]").forEach(button => {
      button.addEventListener("click", () => {
        selected = Number(button.dataset.answer);
        root.querySelectorAll("[data-answer]").forEach(option => {
          option.classList.toggle("selected", option === button);
          option.setAttribute("aria-pressed", String(option === button));
        });
        root.querySelector("#sace-next").disabled = false;
      });
    });

    const record = (value) => {
      answers[stageKey + ":" + questionIndex] = value;
      if (questionIndex + 1 < stage.qs.length) {
        renderQuestion();
      } else {
        current += 1;
        if (current < stages.length) renderQuestion();
        else renderResult();
      }
    };

    root.querySelector("#sace-next").addEventListener("click", () => {
      if (selected !== null) record(selected);
    });
    root.querySelector("#sace-skip").addEventListener("click", () => record(-1));
    root.querySelector(".sace-q h3")?.focus();
  }

  function renderResult() {
    const perStage = stages.map((stage, index) => {
      const stageKey = stage.num || String(index + 1);
      const results = stage.qs.map((question, questionIndex) => {
        const answer = answers[stageKey + ":" + questionIndex];
        return answer !== undefined && answer === question.a;
      });
      return {
        ...stage,
        index,
        total: results.length,
        correct: results.filter(Boolean).length,
        skipped: stage.qs.filter((_, questionIndex) => answers[stageKey + ":" + questionIndex] === -1).length,
        allCorrect: results.every(Boolean)
      };
    });

    const firstUncleared = perStage.findIndex(stage => !stage.allCorrect);
    const placement = firstUncleared === -1 ? perStage.length : firstUncleared;
    const totalQuestions = stages.reduce((count, stage) => count + stage.qs.length, 0);
    const correctAnswers = perStage.reduce((count, stage) => count + stage.correct, 0);
    const skippedAnswers = perStage.reduce((count, stage) => count + stage.skipped, 0);
    const reviewStages = perStage.filter(stage => !stage.allCorrect);

    let verdict;
    let detail;
    if (placement === 0) {
      verdict = "پیشنهاد شروع: ماژول ۱";
      detail = "برای شروع، پایه‌های انگلیسی مهندسی کامپیوتر و دستورهای روزمره را تمرین کن.";
    } else if (placement === perStage.length) {
      verdict = "پاسخ‌های ثبت‌شده در همه ماژول‌ها درست بود.";
      detail = "برای گام بعد، پروژه پورتفولیو را اجرا کن و توانایی توضیح شفاهی آن را جداگانه بررسی کن.";
    } else {
      verdict = `پیشنهاد شروع: ماژول ${placement + 1}`;
      detail = `ماژول ${placement + 1} را برای تمرین بیشتر نگه دار؛ این نتیجه فقط از پرسش‌های همین خودارزیابی به دست آمده است.`;
    }

    const reviewList = reviewStages.length
      ? `<ul class="sace-gaps">${reviewStages.map(stage => `<li><b>ماژول ${stage.index + 1} — ${esc(stage.title)}</b>: ${stage.correct}/${stage.total} پاسخ درست؛ ${stage.skipped} ردشده</li>`).join("")}</ul>`
      : "<p>در این مجموعه پرسشی برای مرور مشخص نشد.</p>";

    const links = (Array.isArray(cfg.nextLinks) ? cfg.nextLinks : []).map(link =>
      `<article><a href="${safeHref(link.href)}" rel="noopener noreferrer">${esc(link.t)}</a><p>${esc(link.d)}</p></article>`
    ).join("");

    root.innerHTML = `
      <div class="sace-result">
        <p class="sace-eyebrow">YOUR STARTING POINT · نقطه شروع پیشنهادی</p>
        <h2>${esc(verdict)}</h2>
        <p>${esc(detail)}</p>
        <p class="sace-note">خلاصه: ${correctAnswers} از ${totalQuestions} پاسخ درست؛ ${skippedAnswers} پرسش ردشده. دو پرسش برای هر ماژول، نمونه‌ای بسیار کوچک است و تسلط یا سطح CEFR را اثبات نمی‌کند.</p>
        <div class="sace-stage-results">
          ${perStage.map(stage => `
            <article class="sace-stage-result">
              <b>${esc(stage.title)}</b>
              <span>${stage.correct}/${stage.total} درست</span>
              <small>${stage.allCorrect ? "پاسخ‌های این بخش درست بود" : "برای مرور دوباره مناسب است"}</small>
            </article>`).join("")}
        </div>
        <h3>ماژول‌هایی برای مرور</h3>
        ${reviewList}
        <h3>منابع پیشنهادی برای ادامه</h3>
        <div class="sace-next-links">${links || "<p>از نقشه راه ماژول‌ها شروع کن.</p>"}</div>
        <div class="sace-actions"><button type="button" class="sace-btn" id="sace-restart">شروع دوباره</button></div>
      </div>`;

    root.querySelector("#sace-restart").addEventListener("click", renderIntro);
  }

  renderIntro();
})();
