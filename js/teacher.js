const Teacher = {
  state: { answerVisible: true, timerSeconds: 120, timerId: null },

  render(lesson, index) {
    return `
      <div class="lesson-header">
        <div><div class="eyebrow">${lesson.week} · Teacher mode</div><h1>${lesson.title}</h1><p class="lesson-subtitle">Display instructions, control the activity and record feedback.</p></div>
      </div>
      <div class="teacher-panel">
        <div>
          <div class="teacher-controls">
            <button type="button" id="toggleAnswers">${this.state.answerVisible ? "Hide" : "Show"} model answers</button>
            <button type="button" id="toggleViet">Hide Vietnamese translations</button>
            <button type="button" id="teacherReset">Reset lesson timer</button>
          </div>
          <div class="card">
            <div class="section-label"><span>◎</span> Activity instructions</div>
            <h2>Teacher prompt</h2>
            <p style="font-size:19px">${lesson.instructions}</p>
            <ol class="activities">${lesson.activities.map(x => `<li>${x}</li>`).join("")}</ol>
          </div>
          <div class="card ${this.state.answerVisible ? "" : "hidden-answer"}">
            <div class="section-label"><span>💬</span> Model answer</div>
            <div class="model-box">${lesson.model}</div>
          </div>
          ${lesson.bible ? `<div class="card ${this.state.answerVisible ? "" : "hidden-answer"}"><h3>Reading text</h3><p>${lesson.bible}</p></div>` : ""}
        </div>
        <div>
          <div class="card timer-card">
            <div class="section-label" style="justify-content:center"><span>◷</span> Speaking timer</div>
            <div class="timer" id="teacherTimer">01:00</div>
            <div class="timer-options" id="teacherTimerOptions">
              ${[30,60,120,180,300].map(t => `<button type="button" data-time="${t}" class="${t === this.state.timerSeconds ? "active" : ""}">${t === 30 ? "30 sec" : t === 60 ? "1 min" : t === 120 ? "2 min" : t === 180 ? "3 min" : "5 min"}</button>`).join("")}
            </div>
            <div class="timer-controls"><button class="primary" id="teacherStart" type="button">Start</button><button class="secondary-btn" id="teacherStop" type="button">Stop</button></div>
          </div>
          <div class="card feedback-area">
            <h3>Assessment</h3>
            <div class="score-inputs" id="teacherScores">
              ${[
                "Confidence","Pronunciation","Fluency","Expression","Eye contact","Story structure","Vocabulary","Independence"
              ].map(name => `<label>${name}<input type="number" min="1" max="5" value="3" data-score="${name}"></label>`).join("")}
            </div>
            <textarea id="teacherFeedback" placeholder="Written feedback..." style="margin-top:12px"></textarea>
            <input id="teacherGoal" type="text" placeholder="One improvement goal for the next presentation" style="margin-top:8px">
            <div class="record-row" style="margin-top:10px"><button class="secondary-btn" type="button" id="teacherRecord">Record performance</button></div>
            <div class="recording-status" id="recordingStatus"></div>
            <button class="primary complete-row" id="teacherSave" type="button" style="margin-top:12px">Save scores & progress</button>
          </div>
        </div>
      </div>`;
  },

  bind(lesson, index) {
    document.getElementById("toggleAnswers").onclick = () => {
      this.state.answerVisible = !this.state.answerVisible;
      App.render();
    };
    document.getElementById("toggleViet").onclick = event => {
      document.body.classList.toggle("hide-vietnamese");
      event.currentTarget.textContent = document.body.classList.contains("hide-vietnamese") ? "Show Vietnamese translations" : "Hide Vietnamese translations";
    };
    document.querySelectorAll("#teacherTimerOptions button").forEach(button => {
      button.onclick = () => {
        this.state.timerSeconds = Number(button.dataset.time);
        this.stopTimer();
        this.updateTimer();
        App.render();
      };
    });
    document.getElementById("teacherReset").onclick = () => { this.stopTimer(); this.updateTimer(); };
    document.getElementById("teacherStart").onclick = () => this.startTimer();
    document.getElementById("teacherStop").onclick = () => this.stopTimer();
    this.bindSavedAssessment(index);
    document.getElementById("teacherSave").onclick = () => {
      const scores = {};
      document.querySelectorAll("#teacherScores input").forEach(input => scores[input.dataset.score] = Number(input.value));
      const feedback = document.getElementById("teacherFeedback").value;
      const goal = document.getElementById("teacherGoal").value;
      const data = Progress.load();
      data.improvementGoal = goal;
      Progress.save(data);
      const progressId = lesson.progressId || index + 1;
      Progress.saveAssessment(progressId, scores, feedback);
      Progress.complete(progressId);
      App.updateProgress();
      App.toast("Scores and lesson progress saved.");
    };
    document.getElementById("teacherRecord").onclick = () => App.toggleRecording();
  },

  bindSavedAssessment(index) {
    const saved = Progress.getLesson(lesson.progressId || index + 1);
    const data = Progress.load();
    document.querySelectorAll("#teacherScores input").forEach(input => {
      if (saved.scores[input.dataset.score]) input.value = saved.scores[input.dataset.score];
    });
    document.getElementById("teacherFeedback").value = saved.feedback;
    document.getElementById("teacherGoal").value = data.improvementGoal || "";
  },

  updateTimer() {
    const el = document.getElementById("teacherTimer");
    if (!el) return;
    const m = Math.floor(this.state.timerSeconds / 60);
    const s = this.state.timerSeconds % 60;
    el.textContent = `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  },
  startTimer() {
    this.stopTimer(false);
    this.state.timerId = setInterval(() => {
      if (this.state.timerSeconds <= 0) { this.stopTimer(); App.toast("Speaking time complete."); return; }
      this.state.timerSeconds--;
      this.updateTimer();
    }, 1000);
  },
  stopTimer(reset = true) {
    clearInterval(this.state.timerId);
    this.state.timerId = null;
    if (reset) {
      const active = document.querySelector("#teacherTimerOptions button.active");
      if (active) this.state.timerSeconds = Number(active.dataset.time);
      this.updateTimer();
    }
  }
};
