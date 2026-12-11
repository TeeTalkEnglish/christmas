const ChristmasMC = {
  state: {
    practiceMode: "read",
    practiceTimer: 60,
    practiceTimerId: null,
    speechToken: 0,
    attempts: [1, 1]
  },

  steps: [
    ["GREET", "Welcome everyone.", "Good evening, everyone!"],
    ["INTRODUCE", "Explain what is happening.", "Tonight, we're here to celebrate Christmas together."],
    ["WISH", "Share a warm Christmas wish.", "I wish you all a wonderful Christmas."],
    ["TRANSITION", "Move smoothly to the next activity.", "Now, let's move on to our next activity."],
    ["CLOSE", "Thank everyone and end warmly.", "Thank you for being here. Have a safe trip home."]
  ],

  categories: [
    {
      title: "Welcoming People",
      expressions: [
        ["Good evening, everyone!", "Chào buổi tối mọi người!", ["Good evening"]],
        ["Welcome to our Christmas celebration!", "Chào mừng đến với buổi lễ Giáng sinh của chúng ta!", ["Welcome", "Christmas celebration"]],
        ["It's lovely to see you all here.", "Thật vui khi được gặp tất cả mọi người ở đây.", ["lovely to see"]],
        ["Thank you all for coming.", "Cảm ơn tất cả mọi người đã đến.", ["Thank you", "coming"]]
      ]
    },
    {
      title: "Giving Christmas Wishes",
      expressions: [
        ["Merry Christmas, everyone!", "Chúc mọi người Giáng sinh vui vẻ!", ["Merry Christmas"]],
        ["I wish you all a wonderful Christmas.", "Tôi chúc tất cả mọi người một mùa Giáng sinh tuyệt vời.", ["wish", "wonderful Christmas"]],
        ["May your Christmas be filled with love and happiness.", "Chúc Giáng sinh của bạn tràn ngập tình yêu và hạnh phúc.", ["love", "happiness"]],
        ["Wishing you good health and success in the New Year.", "Chúc bạn sức khỏe dồi dào và thành công trong năm mới.", ["good health", "success", "New Year"]]
      ]
    },
    {
      title: "Introducing Activities",
      expressions: [
        ["Now, it's time to enjoy our Christmas dinner!", "Bây giờ, đã đến lúc thưởng thức bữa tối Giáng sinh!", ["time", "Christmas dinner"]],
        ["Let's move on to our next activity.", "Hãy chuyển sang hoạt động tiếp theo.", ["move on", "next activity"]],
        ["It's time for our Christmas gift exchange!", "Đã đến lúc trao đổi quà Giáng sinh!", ["time", "gift exchange"]],
        ["Please give them a big round of applause!", "Xin hãy dành cho họ một tràng pháo tay thật lớn!", ["big round of applause"]]
      ]
    },
    {
      title: "Engaging the Audience",
      expressions: [
        ["Is everyone having a good time?", "Mọi người có đang vui không?", ["everyone", "good time"]],
        ["Are you ready for our next activity?", "Mọi người đã sẵn sàng cho hoạt động tiếp theo chưa?", ["ready", "next activity"]],
        ["Can I hear a big Merry Christmas?", "Tôi có thể nghe mọi người hô thật to “Giáng sinh vui vẻ” không?", ["big Merry Christmas"]],
        ["Let's give everyone a big round of applause!", "Hãy dành cho mọi người một tràng pháo tay thật lớn!", ["everyone", "big round of applause"]]
      ]
    },
    {
      title: "Ending the Event",
      expressions: [
        ["Thank you for being here tonight.", "Cảm ơn mọi người đã có mặt tối nay.", ["Thank you", "being here"]],
        ["It's been a wonderful evening.", "Đó là một buổi tối tuyệt vời.", ["wonderful evening"]],
        ["Have a safe trip home.", "Chúc mọi người về nhà an toàn.", ["safe trip home"]],
        ["Wishing you all the best for the New Year.", "Chúc mọi điều tốt đẹp nhất đến với mọi người trong năm mới.", ["all the best", "New Year"]]
      ]
    }
  ],

  situations: [
    {
      title: "Situation 1: Dinner isn't ready yet.",
      answers: [
        "While we're waiting, let's enjoy some music.",
        "Please make yourselves comfortable.",
        "We'll get started in just a few minutes."
      ]
    },
    {
      title: "Situation 2: You need everyone's attention.",
      answers: [
        "Excuse me, everyone!",
        "May I have your attention, please?",
        "Could everyone gather around for a moment?"
      ]
    },
    {
      title: "Situation 3: Nobody responds to your question.",
      answers: [
        "Come on, everyone! Don't be shy!",
        "Let's try that one more time!"
      ]
    },
    {
      title: "Situation 4: You forget what to say.",
      answers: [
        "Let me think for a moment.",
        "Now, where were we?",
        "Anyway, let's move on to the next activity."
      ]
    }
  ],

  practiceScript: [
    "Good evening, everyone!",
    "Welcome to our Christmas celebration.",
    "Thank you for coming and sharing this special evening with us.",
    "Now, let's enjoy our Christmas dinner together.",
    "After dinner, we'll have a fun Christmas game.",
    "Merry Christmas, everyone!"
  ],

  checklist: [
    "I can welcome a group of people.",
    "I can give Christmas wishes.",
    "I can introduce an activity.",
    "I can make announcements.",
    "I can keep an audience engaged.",
    "I can end an event politely.",
    "I can speak for 1–2 minutes without reading."
  ],

  challenges: [
    {
      title: "Challenge A: Host a Family Christmas Dinner",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85",
      alt: "Family and friends gathered around a festive dinner table",
      scenario: "You are hosting a Christmas dinner at home.",
      mission: [
        "Welcome everyone.",
        "Give a Christmas wish.",
        "Introduce Christmas dinner.",
        "Invite everyone to enjoy the food.",
        "Introduce a family game.",
        "Thank everyone before ending."
      ],
      expressions: ["It's wonderful to have everyone together.", "I hope you enjoy the food.", "Let's play a Christmas game!", "Thank you for making this evening special."],
      time: "1–2 minutes"
    },
    {
      title: "Challenge B: Host an Australian Workplace Christmas Party",
      image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=85",
      alt: "Coworkers enjoying an evening celebration together",
      scenario: "You are the MC at your company's Christmas party in Australia.",
      mission: [
        "Welcome your coworkers.",
        "Thank everyone for their hard work this year.",
        "Introduce Christmas dinner.",
        "Announce the gift exchange.",
        "Invite everyone to join a Christmas game.",
        "Give a closing Christmas wish."
      ],
      expressions: ["Thank you for your hard work this year.", "It's time to relax and enjoy ourselves.", "Let's move on to the gift exchange.", "We hope you have a fantastic evening!"],
      time: "2–3 minutes"
    }
  ],

  render() {
    const saved = Progress.load();
    const checked = saved.mcChecklist || [];
    document.getElementById("app").innerHTML = `
      <div class="mc-page">
        <section class="mc-hero">
          <div class="mc-hero-photo" role="img" aria-label="Warmly decorated Christmas gathering with family and friends"></div>
          <div class="mc-hero-shade"></div>
          <div class="mc-hero-content">
            <p class="mc-eyebrow">CHRISTMAS PUBLIC SPEAKING · PRACTICAL ENGLISH</p>
            <h1>Christmas MC Skills</h1>
            <p class="mc-hero-subtitle">Learn how to welcome guests, give Christmas wishes and confidently host a Christmas celebration in English.</p>
            <div class="mc-facts"><span>A2–B1</span><span>30–45 minutes</span><span>Speaking | Listening | Pronunciation</span></div>
            <button type="button" class="hero-cta" id="mcStart">Start Learning <span>↓</span></button>
          </div>
        </section>

        <section class="mc-intro card" id="mcLessonStart">
          <div class="section-label"><span>✦</span> Your real-life goal</div>
          <p>Imagine standing in front of your family, friends or coworkers at a Christmas gathering. Do you know what to say?</p>
          <p>In this lesson, you'll learn how to speak naturally and confidently as an MC at Christmas events.</p>
          <p class="mc-practical-note"><strong>Made for real life in Australia:</strong> practise friendly, natural English you can use at a family dinner or workplace celebration.</p>
        </section>

        <section class="mc-section" aria-labelledby="mcStepsHeading">
          <div class="part-heading"><span>THE MC FLOW</span><h2 id="mcStepsHeading">The 5 Steps of Being a Good MC</h2></div>
          <div class="mc-step-grid">${this.steps.map(([word, explanation, example], index) => `
            <article class="mc-step-card"><span class="mc-step-number">0${index + 1}</span><h3>${word}</h3><p>${explanation}</p><blockquote>“${example}”</blockquote></article>`).join("")}</div>
        </section>

        <section class="mc-section" aria-labelledby="mcSituationsHeading">
          <div class="part-heading"><span>REAL-LIFE SPEAKING</span><h2 id="mcSituationsHeading">Speaking Situations</h2></div>
          <div class="mc-situation-grid">
            <article class="mc-situation-card">
              <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85" alt="Family and friends sitting around a festive Christmas dinner table" loading="lazy">
              <div class="mc-situation-copy"><span class="mc-situation-label">SITUATION A</span><h3>Family Christmas Dinner</h3>
                <p>You are hosting Christmas dinner at home. Your family members are waiting for you to welcome everyone.</p>
                <div class="mc-script" aria-label="Family dinner MC script">${[
                  "Good evening, everyone!",
                  "I'm so happy to see you all here tonight.",
                  "Thank you for coming and celebrating Christmas with us.",
                  "I hope everyone enjoys the food, the company and this special time together.",
                  "Merry Christmas, everyone!"
                ].map(line => `<p>${line}</p>`).join("")}</div>
                <h4>Useful expressions</h4><div class="mc-quick-expressions">${["Thank you for joining us.", "It's wonderful to have everyone together.", "Let's enjoy this special evening.", "I'm glad we can celebrate together."].map(text => `<span>${text}</span>`).join("")}</div>
              </div>
            </article>
            <article class="mc-situation-card">
              <img src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=85" alt="Coworkers celebrating together at an evening Christmas party" loading="lazy">
              <div class="mc-situation-copy"><span class="mc-situation-label">SITUATION B</span><h3>Workplace Christmas Party</h3>
                <p>You are asked to welcome your coworkers at the company Christmas party.</p>
                <div class="mc-script" aria-label="Workplace party MC script">${[
                  "Good evening, everyone!",
                  "Welcome to our Christmas party!",
                  "It's wonderful to see everyone here tonight.",
                  "We've all worked hard throughout the year, so tonight is a great opportunity to relax, enjoy ourselves and celebrate together.",
                  "Thank you for being here. Merry Christmas, everyone!"
                ].map(line => `<p>${line}</p>`).join("")}</div>
                <h4>Useful expressions</h4><div class="mc-quick-expressions">${["Welcome to our Christmas celebration!", "Thank you for your hard work this year.", "Let's celebrate our achievements.", "It's time to relax and enjoy ourselves.", "We hope you have a fantastic evening!"].map(text => `<span>${text}</span>`).join("")}</div>
              </div>
            </article>
          </div>
        </section>

        <section class="mc-section" aria-labelledby="mcExpressionsHeading">
          <div class="part-heading"><span>YOUR SPEAKING TOOLKIT</span><h2 id="mcExpressionsHeading">Useful MC Expressions</h2></div>
          <p class="mc-section-intro">Listen, notice the highlighted key words, then tap “Show meaning” when you want Vietnamese support.</p>
          ${this.categories.map((category, categoryIndex) => `
            <section class="mc-expression-group" aria-labelledby="mcCategory${categoryIndex}">
              <h3 id="mcCategory${categoryIndex}">${category.title}</h3>
              <div class="mc-expression-grid">${category.expressions.map((item, index) => this.renderExpression(item, `${categoryIndex}-${index}`)).join("")}</div>
            </section>`).join("")}
        </section>

        <section class="mc-section" aria-labelledby="mcUnexpectedHeading">
          <div class="part-heading"><span>STAY CALM</span><h2 id="mcUnexpectedHeading">What Should You Say?</h2></div>
          <p class="mc-section-intro">An MC doesn't need a perfect script. Choose a calm, friendly expression when something unexpected happens.</p>
          <div class="mc-unexpected-grid">${this.situations.map((situation, index) => `
            <details class="mc-unexpected-card"><summary><span class="mc-situation-label">SITUATION 0${index + 1}</span><strong>${situation.title.replace(/^Situation \d+: /, "")}</strong><span class="mc-reveal-cue">Reveal responses +</span></summary>
              <ul>${situation.answers.map(answer => `<li>${answer}<button type="button" class="mc-audio" data-speak="${this.escapeHtml(answer)}" aria-label="Listen to ${this.escapeHtml(answer)}">▶</button></li>`).join("")}</ul>
            </details>`).join("")}</div>
        </section>

        <section class="mc-section mc-practice-section" aria-labelledby="mcPracticeHeading">
          <div class="part-heading"><span>YOUR TURN</span><h2 id="mcPracticeHeading">Practise Being the MC</h2></div>
          <p class="mc-section-intro">Start with a model, move to prompts, then try speaking without notes.</p>
          <div class="mc-mode-tabs" role="group" aria-label="Choose a speaking practice mode">
            <button type="button" data-practice-mode="read" class="${this.state.practiceMode === "read" ? "active" : ""}" aria-pressed="${this.state.practiceMode === "read"}">1. Read and Practise</button>
            <button type="button" data-practice-mode="prompts" class="${this.state.practiceMode === "prompts" ? "active" : ""}" aria-pressed="${this.state.practiceMode === "prompts"}">2. Speaking Prompts</button>
            <button type="button" data-practice-mode="notes" class="${this.state.practiceMode === "notes" ? "active" : ""}" aria-pressed="${this.state.practiceMode === "notes"}">3. Speak Without Notes</button>
          </div>
          <div class="mc-practice-panel" id="mcPracticePanel">${this.renderPracticePanel()}</div>
        </section>

        <section class="mc-section" aria-labelledby="mcChallengesHeading">
          <div class="part-heading"><span>FINAL ROLE-PLAY</span><h2 id="mcChallengesHeading">Host a Christmas Gathering</h2></div>
          <p class="mc-section-intro">Create your own speech. Use these hints only if you need them—there is no complete dialogue to memorise.</p>
          <div class="mc-challenge-grid">${this.challenges.map((challenge, index) => `
            <article class="mc-challenge-card" data-challenge="${index}">
              <img src="${challenge.image}" alt="${challenge.alt}" loading="lazy">
              <div class="mc-challenge-copy"><span class="mc-situation-label">SPEAKING CHALLENGE 0${index + 1}</span><h3>${challenge.title.replace(/^Challenge [AB]: /, "")}</h3>
                <p><strong>Your role:</strong> ${challenge.scenario}</p>
                <h4>Your mission</h4><ol>${challenge.mission.map(item => `<li>${item}</li>`).join("")}</ol>
                <p class="mc-target-time"><strong>Target speaking time:</strong> ${challenge.time}</p>
                <button type="button" class="mc-hint-toggle" data-toggle-hints="${index}" aria-expanded="false">Show optional expressions</button>
                <div class="mc-hints" id="mcHints${index}" hidden><div>${challenge.expressions.map(text => `<span>${text}</span>`).join("")}</div></div>
                <div class="mc-challenge-footer"><button type="button" class="secondary-btn" data-repeat-challenge="${index}">Repeat challenge</button><span class="mc-attempt-count" aria-live="polite">Attempt 1</span></div>
                <p class="mc-repeat-status" data-repeat-status="${index}" aria-live="polite"></p>
              </div>
            </article>`).join("")}</div>
        </section>

        <section class="mc-section mc-self-check" aria-labelledby="mcSelfCheckHeading">
          <div class="part-heading"><span>LOOK HOW FAR YOU'VE COME</span><h2 id="mcSelfCheckHeading">Self-Assessment</h2></div>
          <p class="mc-section-intro">Check each skill you feel ready to use. Your progress updates as you go.</p>
          <div class="mc-check-progress"><div class="mc-check-progress-label"><strong id="mcCheckCount">0 of ${this.checklist.length} skills checked</strong><span id="mcCheckPercent">0%</span></div><div class="mc-check-track"><span id="mcCheckBar"></span></div></div>
          <div class="mc-checklist">${this.checklist.map((item, index) => `
            <label class="mc-check-item ${checked[index] ? "checked" : ""}"><input type="checkbox" data-mc-check="${index}" ${checked[index] ? "checked" : ""}><span>${item}</span><b aria-hidden="true">✓</b></label>`).join("")}</div>
          <p class="mc-check-complete" id="mcCheckComplete" role="status" aria-live="polite">${checked.length === this.checklist.length && checked.every(Boolean) ? "Wonderful work—you've completed this lesson!" : "Keep practising. Confidence grows one gathering at a time."}</p>
        </section>
      </div>`;

    this.bind();
    this.updateChecklistProgress(checked);
  },

  renderExpression(item, id) {
    const phrase = item[0];
    const pattern = new RegExp(`(${item[2].map(word => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
    const highlighted = phrase.split(pattern).map(part => item[2].some(word => word.toLowerCase() === part.toLowerCase()) ? `<strong>${part}</strong>` : part).join("");
    return `<article class="mc-expression-card"><div class="mc-expression-main"><p>${highlighted}</p>
      <button type="button" class="mc-audio" data-speak="${this.escapeHtml(phrase)}" aria-label="Listen to ${this.escapeHtml(phrase)}">▶</button></div>
      <button type="button" class="mc-meaning-toggle" data-meaning="${id}" aria-expanded="false">Show meaning</button>
      <p class="mc-vietnamese" lang="vi" id="mcMeaning${id}" hidden>${item[1]}</p></article>`;
  },

  renderPracticePanel() {
    if (this.state.practiceMode === "prompts") {
      return `<div class="mc-practice-content"><span class="mc-mode-label">BUILD YOUR OWN SPEECH</span><h3>Speak from these prompts</h3>
        <p>Make your own sentence for each step. Say your ideas aloud rather than writing a full script.</p>
        <ol class="mc-prompt-list">${["Welcome everyone.", "Thank people for coming.", "Give a Christmas wish.", "Introduce dinner.", "Introduce a game.", "Thank everyone."].map(prompt => `<li>${prompt}</li>`).join("")}</ol>
        <p class="mc-coaching-tip">Try to look up after each idea. You can use different words each time.</p></div>`;
    }
    if (this.state.practiceMode === "notes") {
      return `<div class="mc-practice-content mc-no-notes"><span class="mc-mode-label">NO SCRIPT · JUST SPEAK</span><h3>Your situation</h3>
        <p>You are the MC at a friendly Christmas gathering. Welcome the guests, say something warm about Christmas, introduce an activity and finish politely.</p>
        <div class="mc-practice-clock" id="mcPracticeClock" aria-live="polite">${this.formatTime(this.state.practiceTimer)}</div>
        <div class="mc-timer-controls"><button type="button" class="primary" id="mcTimerStart">${this.state.practiceTimerId ? "Timer running…" : "Start 1-minute timer"}</button><button type="button" class="secondary-btn" id="mcTimerReset">Reset</button></div>
        <p class="mc-timer-status" id="mcTimerStatus" role="status" aria-live="polite">Take a breath, stand tall and speak naturally.</p></div>`;
    }
    return `<div class="mc-practice-content"><span class="mc-mode-label">LISTEN · REPEAT · MAKE IT YOURS</span><h3>Read and Practise</h3>
      <p>Listen to each line, then repeat it. Notice the sentence that is being spoken.</p>
      <div class="mc-practice-script">${this.practiceScript.map((line, index) => `<p data-practice-line="${index}">${line}</p>`).join("")}</div>
      <div class="mc-practice-controls"><button type="button" class="primary" id="mcListenScript">▶ Listen to the script</button><button type="button" class="secondary-btn" id="mcStopScript">Stop</button></div>
      <p class="mc-practice-status" id="mcPracticeStatus" role="status" aria-live="polite">Listen first, then repeat each sentence aloud.</p></div>`;
  },

  bind() {
    document.getElementById("mcStart").onclick = () => document.getElementById("mcLessonStart").scrollIntoView({ behavior: "smooth", block: "start" });
    document.querySelectorAll(".mc-expression-card [data-speak], .mc-audio").forEach(button => button.onclick = () => App.speak(button.dataset.speak, "en-AU"));
    document.querySelectorAll(".mc-meaning-toggle").forEach(button => button.onclick = () => {
      const meaning = document.getElementById(`mcMeaning${button.dataset.meaning}`);
      const showing = button.getAttribute("aria-expanded") !== "true";
      meaning.hidden = !showing;
      button.setAttribute("aria-expanded", String(showing));
      button.textContent = showing ? "Hide meaning" : "Show meaning";
    });
    document.querySelectorAll("[data-practice-mode]").forEach(button => button.onclick = () => this.setPracticeMode(button.dataset.practiceMode));
    document.querySelectorAll("[data-repeat-challenge]").forEach(button => button.onclick = () => this.repeatChallenge(Number(button.dataset.repeatChallenge)));
    document.querySelectorAll("[data-toggle-hints]").forEach(button => button.onclick = () => this.toggleHints(Number(button.dataset.toggleHints)));
    document.querySelectorAll("[data-mc-check]").forEach(input => input.onchange = () => this.saveChecklist());
    this.bindPracticeMode();
  },

  setPracticeMode(mode) {
    clearInterval(this.state.practiceTimerId);
    this.state.practiceTimerId = null;
    this.state.practiceTimer = 60;
    this.stopScript();
    this.state.practiceMode = mode;
    const panel = document.getElementById("mcPracticePanel");
    panel.innerHTML = this.renderPracticePanel();
    document.querySelectorAll("[data-practice-mode]").forEach(button => {
      const active = button.dataset.practiceMode === mode;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    this.bindPracticeMode();
  },

  bindPracticeMode() {
    const listen = document.getElementById("mcListenScript");
    if (listen) listen.onclick = () => this.playScript();
    const stop = document.getElementById("mcStopScript");
    if (stop) stop.onclick = () => this.stopScript();
    const startTimer = document.getElementById("mcTimerStart");
    if (startTimer) startTimer.onclick = () => this.startPracticeTimer();
    const resetTimer = document.getElementById("mcTimerReset");
    if (resetTimer) resetTimer.onclick = () => this.resetPracticeTimer();
  },

  playScript() {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      App.toast("Text-to-speech is not available in this browser.");
      return;
    }
    this.stopScript();
    const token = this.state.speechToken;
    const speakLine = index => {
      if (token !== this.state.speechToken) return;
      document.querySelectorAll("[data-practice-line]").forEach(line => line.classList.toggle("speaking", Number(line.dataset.practiceLine) === index));
      const status = document.getElementById("mcPracticeStatus");
      if (status) status.textContent = `Listen and repeat: ${this.practiceScript[index]}`;
      const utterance = new SpeechSynthesisUtterance(this.practiceScript[index]);
      utterance.lang = "en-AU";
      utterance.rate = 0.88;
      utterance.onend = () => {
        if (token !== this.state.speechToken) return;
        if (index + 1 < this.practiceScript.length) speakLine(index + 1);
        else {
          document.querySelectorAll("[data-practice-line]").forEach(line => line.classList.remove("speaking"));
          if (status) status.textContent = "Your turn—repeat the script aloud in your own natural voice.";
        }
      };
      utterance.onerror = () => {
        if (token === this.state.speechToken && status) status.textContent = "Audio playback stopped. Try listening again.";
      };
      speechSynthesis.speak(utterance);
    };
    speakLine(0);
  },

  stopScript() {
    this.state.speechToken++;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    document.querySelectorAll("[data-practice-line]").forEach(line => line.classList.remove("speaking"));
  },

  startPracticeTimer() {
    if (this.state.practiceTimerId) return;
    const status = document.getElementById("mcTimerStatus");
    if (status) status.textContent = "You're speaking—keep going until the timer ends.";
    const button = document.getElementById("mcTimerStart");
    if (button) button.textContent = "Timer running…";
    this.state.practiceTimerId = setInterval(() => {
      if (this.state.practiceTimer <= 1) {
        this.state.practiceTimer = 0;
        clearInterval(this.state.practiceTimerId);
        this.state.practiceTimerId = null;
        const timerStatus = document.getElementById("mcTimerStatus");
        const startButton = document.getElementById("mcTimerStart");
        if (timerStatus) timerStatus.textContent = "Time's up. Well done—try again and speak a little more naturally.";
        if (startButton) startButton.textContent = "Start again";
      } else {
        this.state.practiceTimer--;
      }
      const clock = document.getElementById("mcPracticeClock");
      if (clock) clock.textContent = this.formatTime(this.state.practiceTimer);
    }, 1000);
  },

  resetPracticeTimer() {
    clearInterval(this.state.practiceTimerId);
    this.state.practiceTimerId = null;
    this.state.practiceTimer = 60;
    const clock = document.getElementById("mcPracticeClock");
    const status = document.getElementById("mcTimerStatus");
    const button = document.getElementById("mcTimerStart");
    if (clock) clock.textContent = this.formatTime(this.state.practiceTimer);
    if (status) status.textContent = "Take a breath, stand tall and speak naturally.";
    if (button) button.textContent = "Start 1-minute timer";
  },

  repeatChallenge(index) {
    this.state.attempts[index]++;
    const card = document.querySelector(`[data-challenge="${index}"]`);
    const counter = card.querySelector(".mc-attempt-count");
    const status = card.querySelector(`[data-repeat-status="${index}"]`);
    counter.textContent = `Attempt ${this.state.attempts[index]}`;
    card.querySelector(".mc-hints").hidden = true;
    const hintButton = card.querySelector(`[data-toggle-hints="${index}"]`);
    hintButton.setAttribute("aria-expanded", "false");
    hintButton.textContent = "Show optional expressions";
    status.textContent = "Ready for another try? Create a fresh speech using the mission above.";
    card.scrollIntoView({ behavior: "smooth", block: "center" });
  },

  toggleHints(index) {
    const card = document.querySelector(`[data-challenge="${index}"]`);
    const hints = card.querySelector(".mc-hints");
    const button = card.querySelector(`[data-toggle-hints="${index}"]`);
    const showing = hints.hidden;
    hints.hidden = !showing;
    button.setAttribute("aria-expanded", String(showing));
    button.textContent = showing ? "Hide all hints" : "Show optional expressions";
  },

  saveChecklist() {
    const checked = this.checklist.map((_, index) => document.querySelector(`[data-mc-check="${index}"]`).checked);
    const data = Progress.load();
    data.mcChecklist = checked;
    Progress.save(data);
    document.querySelectorAll("[data-mc-check]").forEach(input => input.closest(".mc-check-item").classList.toggle("checked", input.checked));
    this.updateChecklistProgress(checked);
    if (checked.every(Boolean)) {
      Progress.complete(3);
      App.updateProgress();
      App.renderNav();
    }
  },

  updateChecklistProgress(checked) {
    const count = checked.filter(Boolean).length;
    const percent = Math.round(count / this.checklist.length * 100);
    const countEl = document.getElementById("mcCheckCount");
    const percentEl = document.getElementById("mcCheckPercent");
    const bar = document.getElementById("mcCheckBar");
    const complete = document.getElementById("mcCheckComplete");
    if (countEl) countEl.textContent = `${count} of ${this.checklist.length} skills checked`;
    if (percentEl) percentEl.textContent = `${percent}%`;
    if (bar) bar.style.width = `${percent}%`;
    if (complete) complete.textContent = percent === 100 ? "Wonderful work—you've completed this lesson!" : "Keep practising. Confidence grows one gathering at a time.";
  },

  formatTime(seconds) {
    return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  },

  escapeHtml(text) {
    return text.replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }
};
