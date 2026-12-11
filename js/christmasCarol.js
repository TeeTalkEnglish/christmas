const ChristmasCarol = {
  vocabulary: [
    { word:"Christmas Eve", visual:"🌙🎄", ipa:"/ˌkrɪsməs ˈiːv/", meaning:"Đêm Giáng sinh", definition:"The evening before Christmas Day.", example:"We usually have dinner together on Christmas Eve." },
    { word:"cheerful", visual:"😊", ipa:"/ˈtʃɪəfəl/", meaning:"Vui vẻ, phấn khởi", definition:"Happy and positive.", example:"Fred is always cheerful at Christmas." },
    { word:"nephew", visual:"👦", ipa:"/ˈnefjuː/", meaning:"Cháu trai (con của anh/chị/em)", definition:"The son of your brother or sister.", example:"Scrooge's nephew visits him." },
    { word:"greedy", visual:"💰", ipa:"/ˈɡriːdi/", meaning:"Tham lam", definition:"Wanting more money or things than you need.", example:"Scrooge is a greedy old man." },
    { word:"miser", visual:"🪙", ipa:"/ˈmaɪzə(r)/", meaning:"Người keo kiệt", definition:"Someone who hates spending money.", example:"Scrooge is a rich miser." },
    { word:"employee", visual:"💼", ipa:"/ɪmˈplɔɪiː/", meaning:"Nhân viên", definition:"A person who works for a company or someone.", example:"Bob is Scrooge's employee." },
    { word:"employer", visual:"🏢", ipa:"/ɪmˈplɔɪə(r)/", meaning:"Người sử dụng lao động", definition:"A person or company that gives someone a job.", example:"Scrooge is Bob's employer." },
    { word:"charity", visual:"🤝", ipa:"/ˈtʃærəti/", meaning:"Từ thiện", definition:"Help given to people who need it.", example:"Some people collect money for charity at Christmas." },
    { word:"donate", visual:"🎁", ipa:"/dəʊˈneɪt/", meaning:"Quyên góp", definition:"To give money or things to help others.", example:"We donate clothes to poor families." },
    { word:"refuse", visual:"🙅", ipa:"/rɪˈfjuːz/", meaning:"Từ chối", definition:"To say no to something.", example:"Scrooge refuses to help the poor." },
    { word:"invite", visual:"💌", ipa:"/ɪnˈvaɪt/", meaning:"Mời", definition:"To ask someone to come somewhere.", example:"Fred invites Scrooge to Christmas dinner." },
    { word:"ghost", visual:"👻", ipa:"/ɡəʊst/", meaning:"Hồn ma", definition:"The spirit of a dead person.", example:"Scrooge sees a ghost on Christmas Eve." }
  ],

  expressions: [
    { expression:"Merry Christmas!", meaning:"Giáng sinh vui vẻ!", example:"I say “Merry Christmas!” to my neighbours." },
    { expression:"Christmas dinner", meaning:"Bữa tối Giáng sinh", example:"We have Christmas dinner with our family." },
    { expression:"Ask for help", meaning:"Xin được giúp đỡ", example:"You can ask for help when you have a problem." },
    { expression:"Give money to charity", meaning:"Quyên góp tiền từ thiện", example:"They give money to charity every December." },
    { expression:"Treat someone badly", meaning:"Đối xử tệ với ai", example:"A good employer does not treat employees badly." },
    { expression:"Be kind to others", meaning:"Tử tế với người khác", example:"We can be kind to others throughout the year." }
  ],

  matchingMeanings: [],
  speakingAnswers: {},
  currentQuestion: 0,
  questions: [
    { question:"What do you usually do on Christmas Eve?", hints:["have dinner","spend time with family","watch a film"] },
    { question:"Are you a cheerful person?", hints:["usually feel happy","make other people smile","sometimes feel quiet"] },
    { question:"Do you usually invite friends to your home for Christmas?", hints:["invite friends","have dinner together","prefer a quiet evening"] },
    { question:"Have you ever donated money or clothes to charity?", hints:["donate money","give clothes","help people in need"] },
    { question:"What do you think about people who are greedy?", hints:["want too much","share with others","be kind"] },
    { question:"How should employers treat their employees?", hints:["be respectful","listen to them","treat them fairly"] }
  ],

  render() {
    const saved = Progress.getLesson(2);
    const meaningOptions = this.vocabulary.map(item => item.meaning);
    this.matchingMeanings = meaningOptions.slice(5).concat(meaningOptions.slice(0, 5));

    document.getElementById("app").innerHTML = `
      <div class="carol-page">
        <header class="lesson-header">
          <div>
            <div class="eyebrow">CHRISTMAS VOCABULARY · LESSON 2</div>
            <h1>A Christmas Carol – Christmas Vocabulary</h1>
            <p class="lesson-subtitle">Learn useful Christmas words and expressions through a classic Christmas story.</p>
            <p class="carol-focus"><strong>Focus:</strong> Vocabulary, Listening and Speaking</p>
          </div>
          <span class="level-badge">A2–B1</span>
        </header>

        <section class="card carol-video-section" aria-labelledby="carolVideoHeading">
          <div class="section-label"><span>▶</span> Watch and listen</div>
          <h2 id="carolVideoHeading">Christmas Eve | A Christmas Carol</h2>
          <div class="video-frame carol-video"><iframe src="https://www.youtube-nocookie.com/embed/x0R5kyysPRw" title="Christmas Eve | A Christmas Carol 1 | Animated Story | Classic Tale for Kids" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
          <ol class="carol-watch-steps">
            <li>Watch the video once to understand the story.</li>
            <li>Watch it again and listen for familiar and unfamiliar words.</li>
            <li>Learn the new vocabulary below.</li>
            <li>Practise using the new words in your own sentences.</li>
          </ol>
        </section>

        <section class="card carol-vocabulary" aria-labelledby="carolVocabularyHeading">
          <div class="part-heading"><span>12 WORDS</span><h2 id="carolVocabularyHeading">Christmas Vocabulary</h2></div>
          <p class="carol-intro">Use the visual cues, pronunciation, definitions and examples to learn each word.</p>
          <div class="carol-vocab-grid">
            ${this.vocabulary.map(item => `
              <article class="carol-word-card">
                <div class="carol-word-heading"><span class="carol-word-visual" aria-hidden="true">${item.visual}</span><div class="carol-word-copy"><h3>${item.word}</h3><span class="carol-ipa">${item.ipa}</span></div><button type="button" class="carol-audio" data-carol-speak="${item.word}" aria-label="Listen to ${item.word}">▶</button></div>
                <p class="carol-meaning" lang="vi">${item.meaning}</p>
                <div class="carol-detail"><p><strong>Definition:</strong> ${item.definition}</p><p><strong>Example:</strong> ${item.example}</p></div>
              </article>`).join("")}
          </div>
        </section>

        <section class="card carol-expressions" aria-labelledby="carolExpressionsHeading">
          <div class="part-heading"><span>USEFUL PHRASES</span><h2 id="carolExpressionsHeading">Useful Christmas Expressions</h2></div>
          <div class="carol-expression-grid">
            ${this.expressions.map(item => `
              <article class="carol-expression-card">
                <div class="carol-expression-heading"><h3>${item.expression}</h3><button type="button" class="carol-audio" data-carol-speak="${item.expression}" aria-label="Listen to ${item.expression}">▶</button></div>
                <p class="carol-meaning" lang="vi">${item.meaning}</p>
                <p class="carol-example"><strong>Example:</strong> ${item.example}</p>
              </article>`).join("")}
          </div>
        </section>

        <section class="card carol-activity" aria-labelledby="matchHeading">
          <div class="part-heading"><span>ACTIVITY A</span><h2 id="matchHeading">Match the Meaning</h2></div>
          <p>Choose the Vietnamese meaning that matches each English word.</p>
          <div class="carol-match-list">
            ${this.vocabulary.map((item, index) => `
              <label class="carol-match-row"><strong>${item.word}</strong><select data-match="${index}" aria-label="Vietnamese meaning for ${item.word}"><option value="">Choose a meaning</option>${this.matchingMeanings.map(meaning => `<option value="${meaning}">${meaning}</option>`).join("")}</select></label>`).join("")}
          </div>
          <button type="button" class="primary" id="checkMatching">Check answers</button>
          <div class="carol-result" id="matchingResult" role="status" aria-live="polite"></div>
        </section>

        <section class="card carol-activity" aria-labelledby="fillHeading">
          <div class="part-heading"><span>ACTIVITY B</span><h2 id="fillHeading">Complete the Sentences</h2></div>
          <p>Use each word from the word bank once.</p>
          <div class="carol-word-bank"><strong>Word bank:</strong> ${this.vocabulary.map(item => `<span>${item.word}</span>`).join("")}</div>
          <ol class="carol-fill-list">
            ${[
              ["Scrooge wants more money than he needs. He is","greedy"],
              ["Fred is Scrooge's","nephew"],
              ["December 24, the evening before Christmas Day, is","Christmas Eve"],
              ["Some people","donate","money to help poor families."],
              ["Scrooge sees a","ghost","on Christmas Eve."],
              ["Bob works for Scrooge. Bob is his","employee"],
              ["Scrooge gives Bob a job. Scrooge is his","employer"],
              ["People collect money for","charity","at Christmas."],
              ["Scrooge says no when people ask him to help. He","refuses","to help the poor."],
              ["Fred","invites","Scrooge to Christmas dinner."],
              ["Someone who is happy and positive is","cheerful"],
              ["Someone who hates spending money is a","miser"]
            ].map((parts, index) => `<li>${parts[0]} <select data-fill="${index}" aria-label="Answer for sentence ${index + 1}"><option value="">Choose a word</option>${this.vocabulary.map(item => `<option value="${item.word}">${item.word}</option>`).join("")}</select> ${parts.length === 3 ? parts[2] : ""}</li>`).join("")}
          </ol>
          <button type="button" class="primary" id="checkFill">Check answers</button>
          <div class="carol-result" id="fillResult" role="status" aria-live="polite"></div>
        </section>

        <section class="card carol-activity" aria-labelledby="chooseHeading">
          <div class="part-heading"><span>ACTIVITY C</span><h2 id="chooseHeading">Choose the Correct Word</h2></div>
          <p>Choose an answer. You will see feedback straight away.</p>
          <div class="carol-mcq-list">
            ${[
              { q:"What do we call a person who hates spending money?", answer:"miser", options:["miser","employee","ghost"], why:"A miser hates spending money." },
              { q:"Your sister's son is your...", answer:"nephew", options:["employer","nephew","miser"], why:"A nephew is the son of your brother or sister." },
              { q:"If you give clothes to help a family, you...", answer:"donate", options:["refuse","invite","donate"], why:"Donate means to give money or things to help others." },
              { q:"A person or company that gives someone a job is an...", answer:"employer", options:["employee","employer","charity"], why:"An employer gives someone a job; an employee works for them." },
              { q:"If you say no to an invitation, you...", answer:"refuse", options:["refuse","cheerful","invite"], why:"Refuse means to say no to something." },
              { q:"The spirit of a dead person is a...", answer:"ghost", options:["ghost","nephew","charity"], why:"A ghost is the spirit of a dead person." }
            ].map((item, index) => `
              <fieldset class="carol-mcq" data-mcq="${index}" data-answer="${item.answer}" data-explanation="${item.why}">
                <legend>${index + 1}. ${item.q}</legend>
                <div>${item.options.map(option => `<label><input type="radio" name="carol-mcq-${index}" value="${option}"> ${option}</label>`).join("")}</div>
                <p class="carol-mcq-feedback" aria-live="polite"></p>
              </fieldset>`).join("")}
          </div>
        </section>

        <section class="card carol-speaking" aria-labelledby="talkHeading">
          <div class="part-heading"><span>SPEAKING PRACTICE</span><h2 id="talkHeading">Let's Talk About Christmas</h2></div>
          <p>Answer in complete sentences. Use a hint if you need help, then move on when you are ready.</p>
          <div class="carol-question-card">
            <div class="carol-question-count" id="carolQuestionCount"></div>
            <h3 id="carolQuestion"></h3>
            <div class="carol-hints" id="carolHints"></div>
            <label class="carol-answer-label" for="carolAnswer">Your answer</label>
            <textarea id="carolAnswer" rows="3" placeholder="Try to answer in one or more complete sentences."></textarea>
            <div class="carol-question-controls"><button type="button" class="secondary-btn" id="previousCarolQuestion">Previous</button><button type="button" class="primary" id="nextCarolQuestion">Next question</button></div>
            <div class="record-row carol-record"><button class="secondary-btn" type="button" id="studentRecord">Start speaking practice recording</button></div>
            <div class="recording-status" id="recordingStatus" role="status"></div>
          </div>
        </section>

        <section class="card challenge carol-challenge" aria-labelledby="challengeHeading">
          <div class="part-heading"><span>FINAL SPEAKING CHALLENGE</span><h2 id="challengeHeading">What Makes a Good Christmas?</h2></div>
          <p><strong>Situation:</strong> Imagine you are talking to a friend about Christmas.</p>
          <p>Discuss these ideas in your own words:</p>
          <ul>
            <li>What you usually do on Christmas Eve.</li>
            <li>Who you invite to Christmas dinner.</li>
            <li>What makes someone cheerful.</li>
            <li>Why people should donate to charity.</li>
            <li>Why it is important to be kind to others.</li>
          </ul>
          <p class="carol-challenge-reminder">Try to use at least five new vocabulary words. Make your own answers; you do not need a memorised dialogue.</p>
          <div class="record-row"><button class="secondary-btn" type="button" id="challengeRecord">Record your speaking practice</button></div>
          <div class="recording-status" id="challengeRecordingStatus" role="status"></div>
        </section>

        <div class="carol-complete-row"><button type="button" id="completeCarolLesson" class="primary complete-btn ${saved.completed ? "done" : ""}">${saved.completed ? "✓ Lesson completed" : "Mark lesson complete"}</button></div>
      </div>`;

    this.bind();
    this.showQuestion();
  },

  bind() {
    document.querySelectorAll("[data-carol-speak]").forEach(button => button.onclick = () => App.speak(button.dataset.carolSpeak));
    document.getElementById("checkMatching").onclick = () => this.checkSelects("match", "matchingResult", "meaning");
    document.getElementById("checkFill").onclick = () => this.checkSelects("fill", "fillResult", "word");
    document.querySelectorAll(".carol-mcq input").forEach(input => input.onchange = () => {
      const field = input.closest(".carol-mcq");
      const feedback = field.querySelector(".carol-mcq-feedback");
      const correct = input.value === field.dataset.answer;
      feedback.className = `carol-mcq-feedback ${correct ? "correct" : "incorrect"}`;
      feedback.textContent = correct ? `Correct! ${field.dataset.explanation}` : `Not quite. The correct answer is “${field.dataset.answer}”. ${field.dataset.explanation}`;
    });
    document.getElementById("previousCarolQuestion").onclick = () => this.changeQuestion(-1);
    document.getElementById("nextCarolQuestion").onclick = () => this.changeQuestion(1);
    document.getElementById("studentRecord").onclick = () => App.toggleRecording();
    document.getElementById("challengeRecord").onclick = () => App.toggleRecording("challengeRecord", "challengeRecordingStatus");
    document.getElementById("completeCarolLesson").onclick = () => {
      Progress.complete(2);
      App.updateProgress();
      App.renderNav();
      const button = document.getElementById("completeCarolLesson");
      button.textContent = "✓ Lesson completed";
      button.classList.add("done");
      App.toast("Lesson marked complete.");
    };
  },

  checkSelects(type, resultId, answerLabel) {
    const items = this.vocabulary;
    const fillAnswers = ["greedy", "nephew", "Christmas Eve", "donate", "ghost", "employee", "employer", "charity", "refuse", "invite", "cheerful", "miser"];
    const selects = [...document.querySelectorAll(`[data-${type}]`)];
    let score = 0;
    selects.forEach((select, index) => {
      const answer = type === "match" ? items[index].meaning : fillAnswers[index];
      select.classList.toggle("carol-correct", select.value === answer);
      select.classList.toggle("carol-incorrect", select.value !== answer);
      if (select.value === answer) score++;
    });
    const correctAnswers = selects.map((select, index) => {
      const answer = type === "match" ? items[index].meaning : fillAnswers[index];
      return `${type === "match" ? items[index].word : index + 1}: ${answer}`;
    });
    const feedback = document.getElementById(resultId);
    feedback.innerHTML = `<strong>Your score: ${score}/${items.length}</strong><p>Correct answers (${answerLabel}s): ${correctAnswers.join(" · ")}</p>`;
  },

  changeQuestion(direction) {
    const answer = document.getElementById("carolAnswer");
    this.speakingAnswers[this.currentQuestion] = answer.value;
    this.currentQuestion = (this.currentQuestion + direction + this.questions.length) % this.questions.length;
    this.showQuestion();
  },

  showQuestion() {
    const item = this.questions[this.currentQuestion];
    document.getElementById("carolQuestionCount").textContent = `Question ${this.currentQuestion + 1} of ${this.questions.length}`;
    document.getElementById("carolQuestion").textContent = item.question;
    document.getElementById("carolHints").innerHTML = `<strong>Useful hints:</strong> ${item.hints.map(hint => `<span>${hint}</span>`).join("")}`;
    document.getElementById("carolAnswer").value = this.speakingAnswers[this.currentQuestion] || "";
    document.getElementById("previousCarolQuestion").disabled = this.currentQuestion === 0;
    document.getElementById("nextCarolQuestion").textContent = this.currentQuestion === this.questions.length - 1 ? "Back to first question" : "Next question";
  }
};
