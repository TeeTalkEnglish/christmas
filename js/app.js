const App = {
  state: {
    lessonIndex: 0,
    mode: "student",
    timerSeconds: 120,
    timerId: null,
    recorder: null,
    chunks: [],
    landing: true
  },

  init() {
    this.readLessonFromUrl();
    this.renderNav();
    this.updateProgress();
    this.bindHeader();
    window.addEventListener("hashchange", () => {
      this.readLessonFromHash();
      this.render();
      window.scrollTo({ top: 0 });
    });
    this.render();
  },

  readLessonFromUrl() {
    const pageName = window.location.pathname.split("/").pop().toLowerCase();
    if (pageName && pageName !== "index.html" && pageName.endsWith(".html")) {
      const slug = pageName.slice(0, -5);
      const index = lessons.findIndex(lesson => lesson.slug === slug);
      if (index >= 0) {
        this.state.lessonIndex = index;
        this.state.landing = false;
        return;
      }
    }
    this.readLessonFromHash();
  },

  readLessonFromHash() {
    const slug = window.location.hash.replace(/^#/, "").trim();
    if (!slug) {
      this.state.landing = true;
      return;
    }
    const index = lessons.findIndex(lesson => lesson.slug === slug);
    if (index >= 0) {
      this.state.lessonIndex = index;
      this.state.landing = false;
    } else {
      this.state.landing = true;
    }
  },

  bindHeader() {
    document.getElementById("resetProgress").onclick = () => {
      if (!confirm("Reset all lesson progress, evaluations and presentation notes?")) return;
      localStorage.removeItem(Progress.key);
      localStorage.removeItem(ChristmasCarol.progressKey);
      this.state.landing = true;
      window.location.href = "index.html";
    };
    document.querySelector(".brand").onclick = event => {
      event.preventDefault();
      this.state.landing = true;
      window.location.href = "index.html";
    };
    document.getElementById("copyLessonLink").onclick = () => this.copyLessonLink();
    document.getElementById("modeToggle").onclick = () => {
      this.state.mode = this.state.mode === "student" ? "teacher" : "student";
      document.getElementById("modeIcon").textContent = this.state.mode === "student" ? "🎓" : "📋";
      document.getElementById("modeLabel").textContent = this.state.mode === "student" ? "Teacher mode" : "Student mode";
      this.state.landing = false;
      this.render();
    };
    document.getElementById("themeToggle").onclick = () => document.body.classList.toggle("contrast");
  },

  renderNav() {
    const nav = document.getElementById("lessonNav");
    const saved = Progress.load();
    let html = `<div class="lesson-nav-group">CHRISTMAS LESSONS</div>
      ${lessons.map((lesson, index) => `
        <a class="lesson-link ${!this.state.landing && this.state.lessonIndex === index ? "active" : ""} ${saved.completed[this.progressId(index)] ? "complete" : ""}" href="${lesson.slug}.html" data-index="${index}">
          <span class="lesson-num"><span>${index + 1}</span></span><span class="lesson-link-text">${lesson.navTitle || lesson.title}</span>
        </a>`).join("")}`
    nav.innerHTML = html;
    nav.querySelectorAll(".lesson-link").forEach(link => {
      link.onclick = event => {
        event.preventDefault();
        this.goToLesson(Number(link.dataset.index));
      };
    });
  },

  progressId(index) {
    return lessons[index].progressId || index + 1;
  },

  updateLessonLinkButton() {
    const button = document.getElementById("copyLessonLink");
    if (!button) return;
    button.hidden = this.state.landing;
  },

  async copyLessonLink(index = this.state.lessonIndex) {
    const lesson = lessons[index];
    if (!lesson) return;
    const base = window.location.href.replace(/[^/]*$/, "");
    const url = `${base}${lesson.slug}.html`;
    try {
      await navigator.clipboard.writeText(url);
      this.toast("Lesson link copied.");
    } catch (_) {
      const input = document.createElement("textarea");
      input.value = url;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      let copied = false;
      try {
        input.select();
        copied = document.execCommand("copy");
      } catch (_) {
        copied = false;
      } finally {
        input.remove();
      }
      if (copied) {
        this.toast("Lesson link copied.");
      } else {
        window.prompt("Copy this lesson link:", url);
      }
    }
  },

  goToLesson(index) {
    ChristmasCarol.stopProjectTimer();
    this.state.lessonIndex = index;
    this.state.landing = false;
    this.state.timerSeconds = 120;
    this.stopTimer();
    const slug = lessons[index]?.slug;
    if (slug) window.location.href = `${slug}.html`;
  },

  render() {
    this.renderNav();
    this.updateLessonLinkButton();
    if (this.state.landing && this.state.mode === "student") {
      document.title = "Christmas Storytelling | TeeTalkEnglish";
      this.renderLanding();
    } else if (this.state.mode === "teacher") {
      const lesson = lessons[this.state.lessonIndex];
      document.title = `${lesson.title} | TeeTalkEnglish`;
      document.getElementById("app").innerHTML = Teacher.render(lesson, this.state.lessonIndex);
      Teacher.bind(lesson, this.state.lessonIndex);
      Teacher.updateTimer();
    } else if (this.state.lessonIndex >= 1 && this.state.lessonIndex <= 4) {
      document.title = `${lessons[this.state.lessonIndex].title} | TeeTalkEnglish`;
      ChristmasCarol.render(this.state.lessonIndex - 1);
    } else if (this.state.lessonIndex === 5) {
      document.title = `${lessons[this.state.lessonIndex].title} | TeeTalkEnglish`;
      ChristmasCarol.renderProject();
    } else if (this.state.lessonIndex === 6) {
      document.title = `${lessons[this.state.lessonIndex].title} | TeeTalkEnglish`;
      ChristmasMC.render();
    } else {
      document.title = `${lessons[this.state.lessonIndex].title} | TeeTalkEnglish`;
      this.renderStudent();
    }
  },

  renderLanding() {
    const data = Progress.load();
    const vocabulary = [
      ["People – Nhân vật", [
        ["Mary","Mary (Đức Maria)","👩🏻","Mary travelled to Bethlehem.","Mary đã đi đến Bethlehem."],
        ["Joseph","Joseph (Thánh Giuse)","👨🏻","Joseph travelled with Mary.","Joseph đã đi cùng Mary."],
        ["Jesus","Chúa Giê-su","👶","Jesus was born in Bethlehem.","Chúa Giê-su được sinh ra tại Bethlehem."],
        ["Angel","Thiên thần","🪽","The angel gave the shepherds good news.","Thiên thần đã mang tin vui cho người chăn cừu."],
        ["Shepherd","Người chăn cừu","🧑‍🌾","The shepherds watched their sheep.","Những người chăn cừu trông coi đàn cừu."],
        ["Wise men","Các nhà thông thái","🧔","The wise men followed the star.","Các nhà thông thái đã đi theo ngôi sao."],
        ["Baby","Em bé","👶🏻","Mary held the baby.","Mary ôm em bé."],
        ["King","Nhà vua","🤴","A king lived in the city.","Một ông vua sống trong thành phố."]
      ]],
      ["Places – Địa điểm", [
        ["Bethlehem","Bethlehem","📍","Mary and Joseph arrived in Bethlehem.","Mary và Joseph đã đến Bethlehem."],
        ["Stable","Chuồng gia súc","🏚️","Jesus was born in a stable.","Chúa Giê-su được sinh trong chuồng gia súc."],
        ["Manger","Máng cỏ","🧺","The baby lay in a manger.","Em bé nằm trong máng cỏ."],
        ["Town","Thị trấn","🏘️","Bethlehem was a small town.","Bethlehem là một thị trấn nhỏ."],
        ["Field","Cánh đồng","🌾","The shepherds stayed in the field.","Người chăn cừu ở ngoài cánh đồng."],
        ["Heaven","Thiên đàng","✨","The angel came from heaven.","Thiên thần đến từ thiên đàng."],
        ["Star","Ngôi sao","⭐","A bright star shone in the sky.","Một ngôi sao sáng chiếu trên bầu trời."]
      ]],
      ["Christmas Objects – Đồ vật Giáng sinh", [
        ["Christmas star","Ngôi sao Giáng sinh","🌟","The Christmas star guided the wise men.","Ngôi sao Giáng sinh dẫn đường cho các nhà thông thái."],
        ["Gift","Món quà","🎁","They brought a special gift.","Họ mang đến một món quà đặc biệt."],
        ["Gold","Vàng","🟡","They gave Jesus gold.","Họ đã tặng vàng cho Chúa Giê-su."],
        ["Frankincense","Nhũ hương","🧴","Frankincense is a fragrant gift.","Nhũ hương là món quà có hương thơm."],
        ["Myrrh","Mộc dược","🏺","The wise men also brought myrrh.","Các nhà thông thái cũng mang theo mộc dược."],
        ["Light","Ánh sáng","💡","The star brought light in the darkness.","Ngôi sao mang ánh sáng trong bóng tối."],
        ["Blanket","Chăn","🧣","Mary wrapped the baby in a blanket.","Mary quấn chăn cho em bé."]
      ]],
      ["Actions – Hành động", [
        ["Travel","Đi du hành","🚶","Mary and Joseph travelled to Bethlehem.","Mary và Joseph đã đi đến Bethlehem."],
        ["Arrive","Đến nơi","📍","They arrived at night.","Họ đến nơi vào buổi tối."],
        ["Give birth","Sinh con","🤱","Mary gave birth to Jesus.","Mary đã sinh ra Chúa Giê-su."],
        ["Visit","Thăm","👋","The shepherds visited the baby.","Người chăn cừu đến thăm em bé."],
        ["Follow","Đi theo","➡️","The wise men followed the star.","Các nhà thông thái đi theo ngôi sao."],
        ["Announce","Thông báo","📣","The angel announced the good news.","Thiên thần công bố tin vui."],
        ["Celebrate","Ăn mừng","🎉","People celebrate Christmas.","Mọi người ăn mừng Giáng sinh."],
        ["Worship","Thờ phượng","🙏","The wise men worshipped Jesus.","Các nhà thông thái thờ phượng Chúa Giê-su."]
      ]],
      ["Storytelling Expressions – Cụm từ kể chuyện", [
        ["A long time ago","Ngày xửa ngày xưa","🕰️","A long time ago, Mary lived nearby.","Ngày xửa ngày xưa, Mary sống ở vùng lân cận."],
        ["One night","Một đêm nọ","🌙","One night, an angel appeared.","Một đêm nọ, một thiên thần hiện ra."],
        ["Suddenly","Đột nhiên","⚡","Suddenly, the sky became bright.","Đột nhiên, bầu trời trở nên sáng."],
        ["At that moment","Ngay lúc đó","☝️","At that moment, the shepherds listened.","Ngay lúc đó, người chăn cừu lắng nghe."],
        ["After that","Sau đó","➡️","After that, they travelled to Bethlehem.","Sau đó, họ đi đến Bethlehem."],
        ["A little later","Một lát sau","⏳","A little later, wise men arrived.","Một lát sau, các nhà thông thái đến."],
        ["Finally","Cuối cùng","🏁","Finally, everyone saw the baby.","Cuối cùng, mọi người nhìn thấy em bé."],
        ["In the end","Cuối cùng / Kết thúc câu chuyện","🔚","In the end, Jesus brought hope.","Cuối cùng, Chúa Giê-su mang lại hy vọng."]
      ]]
    ];
    const vocabHTML = vocabulary.map(([category, words]) => `
      <section class="vocab-category">
        <h3>${category}</h3>
        <div class="vocab-grid">
          ${words.map(([en,vi,icon,example,exampleVi]) => `
            <article class="vocab-card">
              <button type="button" class="vocab-play" data-word="${en}" aria-label="Listen to ${en}">${icon}</button>
              <div><strong>${en}</strong><span class="vocab-vi" id="vi-${en.replace(/\s/g,"-")}">${vi}</span></div>
              <button type="button" class="vocab-sound" data-word="${en}" aria-label="Replay ${en}">▶</button>
              <div class="vocab-example">
                <button type="button" class="reveal-example" data-target="ex-${en.replace(/\s/g,"-")}">Example</button>
                <p id="ex-${en.replace(/\s/g,"-")}"><strong>${example}</strong><span>${exampleVi}</span></p>
              </div>
            </article>`).join("")}
        </div>
      </section>`).join("");
    const complete = !!data.completed[1];
    const carolCards = ChristmasCarol.stories.map((story, storyIndex) => {
      const done = !!data.completed[story.progressId];
      return `<article class="lesson-card carol-index-card ${done ? "is-complete" : ""}">
        <img class="lesson-card-thumbnail" src="https://img.youtube.com/vi/${story.videoId}/hqdefault.jpg" alt="${story.title} thumbnail" loading="lazy">
        <div class="lesson-card-level">A2–B1 · STORY ${storyIndex + 1} OF 4</div>
        <h3>${story.title}</h3>
        <p class="lesson-card-description">${story.summary}</p>
        <div class="lesson-card-footer"><small>${done ? "Lesson complete" : "Video · vocabulary · speaking"}</small><button type="button" class="copy-card-link" data-copy-lesson-link="${storyIndex + 1}">Copy link</button><button type="button" class="start-lesson" data-start-lesson="${storyIndex + 1}">${done ? "Review lesson" : "Start lesson"} <span>→</span></button></div>
      </article>`;
    }).join("");
    const presentationReady = ChristmasCarol.stories.every(story => data.completed[story.progressId]);
    const presentationDone = !!data.completed[lessons[5].progressId];
    const mcDone = !!data.completed[lessons[6].progressId];

    document.getElementById("app").innerHTML = `
      <div class="christmas-landing">
        <section class="christmas-hero">
          <div class="hero-stars" aria-hidden="true"><span>✦</span><span>✦</span><span>✦</span></div>
          <div class="hero-copy">
            <p class="hero-kicker"><span></span> Book 1 · Christmas Public Speaking <span></span></p>
            <h1>HOW TO TELL<br><em>A CHRISTMAS STORY</em></h1>
            <p class="hero-subtitle">Lesson 1 · For beginner storytellers</p>
            <p class="hero-support">Stand up. Look at the audience. Tell the story with confidence.</p>
            <div class="hero-actions"><button type="button" class="hero-cta" id="startStandaloneLesson">${complete ? "Review the lesson" : "Start the lesson"} <span>→</span></button><button type="button" class="hero-share-link" data-copy-lesson-link="0">Copy lesson link</button></div>
          </div>
          <div class="hero-illustration" aria-label="Decorated Christmas trees and gifts">
            <div class="snow-fall" aria-hidden="true"></div>
            <div class="gift gift-left"><span></span></div>
            <div class="tree tree-left"><span>★</span><i></i><i></i><i></i></div>
            <div class="tree tree-main"><span>★</span><i></i><i></i><i></i><i></i><b></b></div>
            <div class="gift gift-right"><span></span></div>
            <div class="lights" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
        </section>
        <div class="course-intro">
          <div><span class="course-season">Standalone public-speaking lesson</span><h2>From reading to storytelling</h2></div>
          <div class="course-stats"><span><strong>2–3</strong><small>Minutes</small></span><span><strong>1</strong><small>Christmas story</small></span><span><strong>5</strong><small>Vocabulary groups</small></span></div>
        </div>
        <section class="lesson-index" aria-labelledby="moreLessonsHeading">
          <div class="week-heading"><span>FOUR-PART STORY COURSE</span><h2 id="moreLessonsHeading">A Christmas Carol: Watch, Learn and Present</h2></div>
          <div class="lesson-card-grid">
            ${carolCards}
            <article class="lesson-card carol-index-card ${presentationDone ? "is-complete" : ""}">
              <img class="lesson-card-thumbnail" src="https://img.youtube.com/vi/${ChristmasCarol.stories[3].videoId}/hqdefault.jpg" alt="Christmas Carol final presentation project" loading="lazy">
              <div class="lesson-card-level">${presentationReady ? "READY FOR THE FINAL PROJECT" : "UNLOCK AFTER FOUR LESSONS"}</div>
              <h3>CHRISTMAS CAROL PRESENTATION</h3>
              <p class="lesson-card-description">Choose one story, plan your talk, practise speaking and check your presentation skills.</p>
              <div class="lesson-card-footer"><small>${presentationDone ? "Project complete" : `${ChristmasCarol.stories.filter(story => data.completed[story.progressId]).length} of 4 story lessons complete`}</small><button type="button" class="copy-card-link" data-copy-lesson-link="5">Copy link</button><button type="button" class="start-lesson" data-start-lesson="5">${presentationReady ? "Open project" : "View requirements"} <span>→</span></button></div>
            </article>
            <article class="lesson-card carol-index-card ${mcDone ? "is-complete" : ""}">
            <img class="lesson-card-thumbnail" src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80" alt="Guests gathered around a warmly decorated Christmas dinner table" loading="lazy">
            <div class="lesson-card-level">A2–B1 · SPEAKING, LISTENING AND PRONUNCIATION</div>
            <h3>Christmas MC Skills</h3>
            <p class="lesson-card-description">Learn to welcome guests, give Christmas wishes and confidently host a celebration in English.</p>
            <div class="lesson-card-footer"><small>${mcDone ? "Lesson complete" : "30–45 minutes · practical speaking"}</small><button type="button" class="copy-card-link" data-copy-lesson-link="6">Copy link</button><button type="button" class="start-lesson" data-start-lesson="6">${mcDone ? "Review lesson" : "Start learning"} <span>→</span></button></div>
            </article>
          </div>
        </section>
        <section class="storytelling-part" id="storytellingPart">
          <div class="part-heading"><span>PART 1</span><h2>What Makes a Good Storyteller?</h2></div>
          <p class="part-intro">Reading is not the same as storytelling. A good storyteller makes the audience feel part of the story.</p>
          <div class="comparison-grid">
            <article class="comparison-card reading-card">
              <div class="comparison-title"><span>A</span><h3>Reading</h3></div>
              <ul><li>Looks down at the paper</li><li>Reads every sentence</li><li>Uses a flat voice</li><li>Rarely looks at the audience</li></ul>
              <div class="demo-script"><strong>Demo:</strong> “Mary and Joseph travelled to Bethlehem. Jesus was born. The shepherds visited him.”</div>
            </article>
            <article class="comparison-card storytelling-card">
              <div class="comparison-title"><span>B</span><h3>Storytelling</h3></div>
              <ul><li>Looks at the audience</li><li>Uses natural gestures</li><li>Changes voice for emotion</li><li>Pauses at important moments</li></ul>
              <div class="demo-script"><strong>Demo:</strong> “One night… Mary and Joseph were far from home. [pause] Suddenly, a bright star appeared!”</div>
            </article>
          </div>
          <div class="thinking-box"><strong>Discuss:</strong> Which speaker is more interesting? Why?</div>
        </section>
        <section class="vocabulary-section" id="vocabularySection">
          <div class="part-heading gold-heading"><span>ESSENTIAL WORDS</span><h2>CHRISTMAS STORY VOCABULARY</h2><em>TỪ VỰNG CÂU CHUYỆN GIÁNG SINH</em></div>
          ${vocabHTML}
        </section>
        <section class="story-structure" id="storyStructure">
          <div class="part-heading"><span>PART 2</span><h2>Organise the Christmas Story</h2></div>
          <div class="story-sequence">
            ${[
              ["1","Introduction","Mary and Joseph travel to Bethlehem."],
              ["2","The baby","Jesus is born in a stable."],
              ["3","The announcement","An angel speaks to the shepherds."],
              ["4","The visit","The shepherds come to worship."],
              ["5","The wise men","They follow the star and bring gifts."],
              ["6","The meaning","They worship Jesus and celebrate hope."]
            ].map(([num,title,text]) => `<article><b>${num}</b><div><strong>${title}</strong><span>${text}</span></div></article>`).join("")}
          </div>
          <button type="button" class="hero-cta" id="practiceStory">Practise telling the story <span>→</span></button>
        </section>
        <section class="lesson-part" id="storyMap">
          <div class="part-heading"><span>PART 3</span><h2>Learn the Structure of a Story</h2></div>
          <div class="story-map">
            ${[
              ["Opening","Introduce the story.","Today, I would like to tell you a story about..."],
              ["Setting","Explain where and when.","A long time ago, in a small town..."],
              ["Characters","Introduce the people.","There was a woman named Mary..."],
              ["Events","Explain what happened.","First... Then... Suddenly..."],
              ["Ending","Explain how it finished.","In the end... This story reminds us that..."]
            ].map(([title,task,example]) => `<article><strong>${title}</strong><span>${task}</span><em>“${example}”</em><button type="button" class="mini-speak" data-speak="${example}">▶ Listen</button></article>`).join("")}
          </div>
        </section>
        <section class="lesson-part" id="videos">
          <div class="part-heading"><span>PART 4</span><h2>Watch and Observe Storytellers</h2></div>
          <div class="video-grid">
            <article class="video-card">
              <h3>Improve Your English with a Christmas Story</h3>
              <div class="video-frame"><iframe src="https://www.youtube.com/embed/L2IKEDDBgzM" title="Improve Your English with a Christmas Story" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
              <div class="watch-prompts"><p><strong>Before:</strong> What do you already know? What interests you about the storyteller?</p><p><strong>While:</strong> How does the speaker begin, pause, use expression and finish?</p><p><strong>After:</strong> Retell the main events. Which technique will you practise?</p></div>
            </article>
            <article class="video-card">
              <h3>Additional Christmas Storytelling</h3>
              <div class="video-frame"><iframe src="https://www.youtube.com/embed/yaVMKjMaCXs" title="Additional Christmas storytelling video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
              <div class="watch-prompts"><p><strong>Before:</strong> What do you expect to hear?</p><p><strong>While:</strong> Does the speaker use gestures, emotion and clear pauses?</p><p><strong>After:</strong> What do you remember? What speaking technique was effective?</p></div>
            </article>
          </div>
        </section>
        <section class="lesson-part" id="expression">
          <div class="part-heading"><span>PART 5</span><h2>Practise Speaking with Expression</h2></div>
          <div class="technique-grid">
            ${[
              ["Pause","Stop between ideas and before important events.","⏸"],
              ["Emphasis","Stress important words.","❗"],
              ["Intonation","Let your voice rise and fall naturally.","↗"],
              ["Emotion","Sound surprised, happy, worried or excited.","😊"]
            ].map(([title,text,icon]) => `<article><span>${icon}</span><strong>${title}</strong><p>${text}</p></article>`).join("")}
          </div>
          <div class="expression-passage">
            ${[
              ["One night, / Mary and Joseph arrived in Bethlehem.","Neutral / calm"],
              ["There was no room… / for them.","Worried"],
              ["Suddenly, / an angel appeared to the shepherds!","Surprised"],
              ["The shepherds were happy / and hurried to see the baby.","Happy"],
              ["Finally, / wise men followed the star and brought gifts.","Excited"]
            ].map(([text,emotion]) => `<div><p>${text}</p><span>${emotion}</span><button type="button" class="mini-speak" data-speak="${text.replaceAll(" / "," ").replace("…","")}">▶ Listen and repeat</button></div>`).join("")}
          </div>
        </section>
        <section class="lesson-part" id="storyScenes">
          <div class="part-heading"><span>PART 6</span><h2>The Christmas Story: Six Scenes</h2></div>
          <div class="scene-grid">
            ${[
              ["1","🚶🏘️","Mary and Joseph travelled to Bethlehem.","Travel · Town · Arrive","A long time ago, Mary and Joseph...","Who? Where? What happened?"],
              ["2","🏚️👶","Mary gave birth to Jesus in a stable.","Stable · Manger · Baby","One night, Mary gave birth...","Describe the place and the baby."],
              ["3","🪽🌾","An angel announced good news to the shepherds.","Angel · Shepherd · Announce","Suddenly, an angel appeared...","How did the shepherds react?"],
              ["4","🧑‍🌾⭐","The shepherds visited Jesus and worshipped him.","Visit · Worship · Star","After that, the shepherds followed...","What did they do next?"],
              ["5","🧔🌟","Wise men saw the star and began to follow it.","Wise men · Follow · Christmas star","A little later, wise men saw...","Where was the star leading them?"],
              ["6","🎁✨","The wise men brought gold, frankincense and myrrh.","Gift · Gold · Worship","Finally, they brought gifts...","How did the story end?"]
            ].map(([num,icon,title,vocab,start,task]) => `<article><div class="scene-icon">${icon}</div><span class="scene-number">SCENE ${num}</span><h3>${title}</h3><p><strong>Keywords:</strong> ${vocab}</p><p><strong>Start:</strong> ${start}</p><div class="scene-task">${task}</div></article>`).join("")}
          </div>
        </section>
        <section class="lesson-part" id="buildStory">
          <div class="part-heading"><span>PART 7</span><h2>Build Your Own Story</h2></div>
          <div class="build-controls"><button type="button" id="togglePrompts">Hide prompts</button><button type="button" id="toggleVocab">Hide helpful vocabulary</button></div>
          <div class="picture-builder">
            <button type="button" id="previousScene" aria-label="Previous scene">←</button>
            <article id="builderCard"></article>
            <button type="button" id="nextScene" aria-label="Next scene">→</button>
          </div>
        </section>
        <section class="lesson-part presentation-section" id="presentation">
          <div class="part-heading"><span>PART 8</span><h2>Stand Up and Tell the Story</h2></div>
          <div class="presentation-grid">
            <div class="presentation-slides" id="presentationSlides"></div>
            <aside class="presentation-controls">
              <ol><li>Stand up.</li><li>Look at the audience.</li><li>Introduce your story.</li><li>Use the pictures as prompts.</li><li>Speak clearly and slowly.</li><li>Use natural gestures.</li><li>Finish confidently.</li></ol>
              <div class="performance-timer" id="performanceTimer">03:00</div>
              <div class="timer-options"><button type="button" data-performance="120">2 min</button><button type="button" data-performance="180" class="active">3 min</button><button type="button" data-performance="300">5 min</button></div>
              <div class="timer-controls"><button type="button" class="primary" id="performanceStart">Start</button><button type="button" class="secondary-btn" id="performanceStop">Stop</button></div>
            </aside>
          </div>
        </section>
        <section class="lesson-part" id="teacherFeedback">
          <div class="part-heading"><span>PART 9</span><h2>Teacher Feedback</h2></div>
          <div class="feedback-panel">
            <div class="teacher-scores">
              ${[
                ["Confidence","Did she speak without excessive hesitation?"],
                ["Pronunciation","Were her words understandable?"],
                ["Fluency","Could she connect her ideas?"],
                ["Expression","Did she use pauses and changes in tone?"],
                ["Eye contact","Did she look at the audience?"],
                ["Story structure","Did she have a clear beginning, middle and ending?"],
                ["Vocabulary","Did she use the new vocabulary correctly?"],
                ["Independence","Could she tell the story without reading everything?"]
              ].map(([skill,question]) => `<label><strong>${skill}</strong><small>${question}</small><input type="range" min="1" max="5" value="3" data-evaluation="${skill}"><span>3 / 5</span></label>`).join("")}
            </div>
            <label class="goal-field">Teacher comments<textarea id="teacherComments" placeholder="Write specific feedback..."></textarea></label>
            <label class="goal-field">One improvement goal for the next presentation<input id="nextGoal" type="text" placeholder="Example: Pause before each important event."></label>
            <button type="button" class="hero-cta" id="saveEvaluation">Save evaluation <span>✓</span></button>
          </div>
        </section>
      </div>`;

    document.getElementById("startStandaloneLesson").onclick = () => this.goToLesson(0);
    document.querySelectorAll("[data-start-lesson]").forEach(button => button.onclick = () => this.goToLesson(Number(button.dataset.startLesson)));
    document.querySelectorAll("[data-copy-lesson-link]").forEach(button => button.onclick = () => this.copyLessonLink(Number(button.dataset.copyLessonLink)));
    document.getElementById("practiceStory").onclick = () => {
      document.getElementById("storyMap").scrollIntoView({ behavior:"smooth" });
    };
    document.querySelectorAll("[data-word]").forEach(button => button.onclick = () => this.speak(button.dataset.word));
    document.querySelectorAll("[data-speak]").forEach(button => button.onclick = () => this.speak(button.dataset.speak));
    document.querySelectorAll(".vocab-card").forEach(card => {
      card.querySelectorAll(".reveal-example").forEach(button => button.onclick = event => {
        event.stopPropagation();
        document.getElementById(button.dataset.target).classList.toggle("revealed");
      });
    });
    document.getElementById("togglePrompts").onclick = event => {
      document.querySelectorAll(".builder-prompts").forEach(el => el.classList.toggle("hidden-prompt"));
      event.currentTarget.textContent = event.currentTarget.textContent.startsWith("Hide") ? "Show prompts" : "Hide prompts";
    };
    document.getElementById("toggleVocab").onclick = event => {
      document.querySelectorAll(".builder-vocab").forEach(el => el.classList.toggle("hidden-prompt"));
      event.currentTarget.textContent = event.currentTarget.textContent.startsWith("Hide") ? "Show helpful vocabulary" : "Hide helpful vocabulary";
    };
    this.initBuilder();
    this.initPresentation();
    this.bindEvaluation();
  },

  initBuilder() {
    const scenes = [
      ["🚶🏘️","Mary and Joseph","Bethlehem","They travel to Bethlehem.","Travel · Arrive · Town","A long time ago... / One night...","Who is in the picture? Where are they? What is happening?"],
      ["🏚️👶","Mary and Joseph","A stable","Jesus is born.","Stable · Manger · Baby","One night... / Give birth","What happened in this place?"],
      ["🪽🧑‍🌾","An angel and shepherds","The fields","An angel announces good news.","Angel · Shepherd · Announce","Suddenly... / At that moment","What news do they hear?"],
      ["🧑‍🌾⭐","The shepherds","Bethlehem","They visit the baby.","Visit · Follow · Worship","After that... / A little later","What do the shepherds do?"],
      ["🧔🌟","The wise men","A journey","They follow the Christmas star.","Wise men · Follow · Star","One night... / First","What are they looking for?"],
      ["🎁✨","The wise men","In Bethlehem","They bring gifts and worship Jesus.","Gold · Gift · Worship","Finally... / In the end","How did the story finish?"]
    ];
    let index = 0;
    const render = () => {
      const [icon,name,place,event,vocab,start,prompt] = scenes[index];
      document.getElementById("builderCard").innerHTML = `
        <div class="builder-icon">${icon}</div><span>PICTURE ${index + 1} OF 6</span><h3>${name}</h3>
        <p><strong>Place:</strong> ${place}</p><p><strong>Event:</strong> ${event}</p>
        <div class="builder-vocab"><strong>Helpful vocabulary:</strong> ${vocab}</div>
        <div class="builder-start"><strong>Sentence starters:</strong> ${start}</div>
        <div class="builder-prompts"><strong>Prompts:</strong> ${prompt}</div>
        <button type="button" class="mini-speak" id="builderSpeak">▶ Practise speaking</button>`;
      document.getElementById("builderSpeak").onclick = () => this.speak(`${name}. ${event} ${start}`);
    };
    render();
    document.getElementById("previousScene").onclick = () => { index = (index + scenes.length - 1) % scenes.length; render(); };
    document.getElementById("nextScene").onclick = () => { index = (index + 1) % scenes.length; render(); };
  },

  initPresentation() {
    const icons = ["🚶","👶","🪽","🧑‍🌾","🧔","🎁"];
    const labels = ["Journey","The birth","Good news","Shepherds visit","Wise men follow","Gifts"];
    document.getElementById("presentationSlides").innerHTML = icons.map((icon,i) =>
      `<button type="button" data-slide="${i}" class="${i === 0 ? "active" : ""}"><span>${icon}</span><small>${labels[i]}</small></button>`
    ).join("");
    let slide = 0;
    document.querySelectorAll("[data-slide]").forEach(button => button.onclick = () => {
      slide = Number(button.dataset.slide);
      document.querySelectorAll("[data-slide]").forEach(x => x.classList.remove("active"));
      button.classList.add("active");
    });
    let seconds = 180;
    let timerId = null;
    const timer = document.getElementById("performanceTimer");
    const update = () => {
      const m = Math.floor(seconds / 60), s = seconds % 60;
      timer.textContent = `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
    };
    document.querySelectorAll("[data-performance]").forEach(button => button.onclick = () => {
      clearInterval(timerId);
      seconds = Number(button.dataset.performance);
      document.querySelectorAll("[data-performance]").forEach(x => x.classList.remove("active"));
      button.classList.add("active");
      update();
    });
    document.getElementById("performanceStart").onclick = () => {
      clearInterval(timerId);
      timerId = setInterval(() => {
        if (seconds <= 0) { clearInterval(timerId); this.toast("Presentation complete."); return; }
        seconds--; update();
      },1000);
    };
    document.getElementById("performanceStop").onclick = () => clearInterval(timerId);
  },

  bindEvaluation() {
    const saved = Progress.load();
    if (saved.evaluation) {
      document.querySelectorAll("[data-evaluation]").forEach(input => {
        if (saved.evaluation[input.dataset.evaluation]) input.value = saved.evaluation[input.dataset.evaluation];
        input.nextElementSibling.textContent = input.value + " / 5";
      });
      document.getElementById("teacherComments").value = saved.evaluation.comments || "";
      document.getElementById("nextGoal").value = saved.evaluation.goal || "";
    }
    document.querySelectorAll("[data-evaluation]").forEach(input => input.oninput = () => {
      input.nextElementSibling.textContent = input.value + " / 5";
    });
    document.getElementById("saveEvaluation").onclick = () => {
      const evaluation = { comments:document.getElementById("teacherComments").value, goal:document.getElementById("nextGoal").value };
      document.querySelectorAll("[data-evaluation]").forEach(input => evaluation[input.dataset.evaluation] = Number(input.value));
      const data = Progress.load();
      data.evaluation = evaluation;
      Progress.save(data);
      Progress.complete(1);
      this.updateProgress();
      this.render();
      this.toast("Teacher evaluation saved.");
    };
  },

  renderStudent() {
    const lesson = lessons[this.state.lessonIndex];
    const lessonProgressId = this.progressId(this.state.lessonIndex);
    const saved = Progress.getLesson(lessonProgressId);
    const confidence = Progress.load().confidence || "beginner";
    document.getElementById("app").innerHTML = `
      <div class="lesson-header">
        <div><div class="eyebrow">${lesson.week} · Lesson ${this.state.lessonIndex + 1}</div><h1>${lesson.title}</h1><p class="lesson-subtitle">${lesson.instructions}</p></div>
        <span class="level-badge">${lesson.level}</span>
      </div>
      <div class="grid-main">
        <div>
          <div class="card">
            <div class="section-label"><span>◎</span> Learning objectives</div>
            <div class="objectives">${lesson.objectives.map(x => `<div class="objective">${x}</div>`).join("")}</div>
          </div>
          <div class="card">
            <div class="section-label"><span>◉</span> Listen and practise</div>
            <h2 style="margin:14px 0 10px">Model</h2>
            <div class="model-box" id="modelText">${lesson.model.split(" ").map(word => `<span>${word}</span>`).join(" ")}</div>
            <div class="practice-line">
              <button type="button" id="playModel">▶ Listen</button>
              <button type="button" class="secondary" id="replayModel">↻ Replay</button>
              ${lesson.pronunciation.map(word => `<button type="button" class="secondary word-btn" data-word="${word}">${word}</button>`).join("")}
            </div>
          </div>
          <div class="card">
            <div class="section-label"><span>▣</span> Speaking activities</div>
            <ol class="activities">${lesson.activities.map(x => `<li>${x}</li>`).join("")}</ol>
          </div>
          ${lesson.extra ? `<div class="card"><div class="section-label"><span>i</span> Speaking note</div><p>${lesson.extra}</p></div>` : ""}
          ${lesson.bible ? `<div class="card"><div class="section-label"><span>✦</span> Bible source</div><p>${lesson.bible}</p></div>` : ""}
          ${this.state.lessonIndex === 3 ? this.storyActivity() : ""}
          ${this.state.lessonIndex === 4 ? this.passageActivity() : ""}
          ${this.state.lessonIndex === 5 ? this.keywordActivity() : ""}
        </div>
        <aside>
          <div class="card challenge">
            <h3>Standing challenge</h3>
            <p>${lesson.challenge}</p>
            <div class="challenge-meta"><span class="tag">Stand up</span><span class="tag">Eye contact</span></div>
          </div>
          <div class="card timer-card">
            <div class="section-label" style="justify-content:center"><span>◷</span> Speaking timer</div>
            <div class="timer" id="studentTimer">02:00</div>
            <div class="timer-options" id="studentTimerOptions">
              ${[30,60,120,180,300].map(t => `<button type="button" data-time="${t}" class="${t === 120 ? "active" : ""}">${t === 30 ? "30 sec" : t === 60 ? "1 min" : t === 120 ? "2 min" : t === 180 ? "3 min" : "5 min"}</button>`).join("")}
            </div>
            <div class="timer-controls"><button class="primary" id="studentStart" type="button">Start</button><button class="secondary-btn" id="studentStop" type="button">Stop</button></div>
          </div>
          <div class="card">
            <div class="section-label"><span>↗</span> Useful expressions</div>
            <div class="expression-chips">${lesson.expressions.map(x => `<span class="chip">${x}</span>`).join("")}</div>
          </div>
          <div class="card">
            <div class="section-label"><span>●</span> Record your speaking</div>
            <div class="record-row"><button class="secondary-btn" type="button" id="studentRecord">Start recording</button></div>
            <div class="recording-status" id="recordingStatus"></div>
          </div>
          <div class="card">
            <div class="section-label"><span>★</span> Confidence tracker</div>
            <div class="timer-options" style="margin:12px 0">
              ${["beginner","intermediate","advanced"].map(level => `<button type="button" class="confidence-btn ${level === confidence ? "active" : ""}" data-level="${level}">${level.toUpperCase()}</button>`).join("")}
            </div>
            <small>Beginner: read text · Intermediate: glance at the audience · Advanced: use keywords</small>
          </div>
          <div class="card">
            <div class="section-label"><span>✓</span> Self-assessment</div>
            <div class="assessment-grid">${["Pronunciation","Voice","Volume","Speed","Eye contact","Body language","Fluency","Confidence"].map(name => `
              <div class="assessment-item"><label><span>${name}</span><strong id="${name.replace(/\s/g,"")}Value">${saved.scores[name] || 3}/5</strong></label>
              <input type="range" min="1" max="5" value="${saved.scores[name] || 3}" data-self="${name}"></div>`).join("")}</div>
            <textarea id="studentFeedback" placeholder="Your reflection..." style="width:100%;min-height:70px;margin-top:10px;border:1px solid var(--line);border-radius:10px;padding:10px">${saved.feedback}</textarea>
            <div class="complete-row"><button class="primary complete-btn ${saved.completed ? "done" : ""}" type="button" id="completeLesson">${saved.completed ? "✓ Lesson completed" : "Mark lesson complete"}</button></div>
          </div>
        </aside>
      </div>`;
    this.bindStudent(lesson);
  },

  storyActivity() {
    return `<div class="card"><div class="section-label"><span>↕</span> Story in order</div><p>Tap the cards in the correct sequence.</p>
      <div class="story-board" id="storyBoard">${["Mary and Joseph","Journey to Bethlehem","Birth of Jesus","Shepherds and angels","Wise men"].map((x,i) => `<div class="story-card"><button type="button" data-order="${i}" draggable="true">${x}</button></div>`).join("")}</div>
      <button class="secondary-btn" type="button" id="checkStory">Check the order</button><p id="storyResult"></p></div>`;
  },

  passageActivity() {
    return `<div class="card"><div class="section-label"><span>/</span> Pause practice</div>
      <p>Luke 2:10–11: <strong>Do not be afraid. / I bring you good news / that will cause great joy / for all the people.</strong></p>
      <div class="practice-line"><button type="button" id="readBible" class="secondary">▶ Listen to model reading</button></div></div>`;
  },

  keywordActivity() {
    return `<div class="card"><div class="section-label"><span>•</span> Keyword notes</div><div class="expression-chips"><span class="chip">CHRISTMAS</span><span class="chip">PEOPLE</span><span class="chip">KINDNESS</span><span class="chip">HELP</span><span class="chip">JOY</span></div></div>`;
  },

  bindStudent(lesson) {
    document.getElementById("playModel").onclick = () => this.speak(lesson.model);
    document.getElementById("replayModel").onclick = () => this.speak(lesson.model);
    document.querySelectorAll(".word-btn").forEach(button => button.onclick = () => this.speak(button.dataset.word));
    document.querySelectorAll("#studentTimerOptions button").forEach(button => button.onclick = () => {
      this.stopTimer();
      this.state.timerSeconds = Number(button.dataset.time);
      document.querySelectorAll("#studentTimerOptions button").forEach(x => x.classList.remove("active"));
      button.classList.add("active");
      this.updateStudentTimer();
    });
    document.getElementById("studentStart").onclick = () => this.startStudentTimer();
    document.getElementById("studentStop").onclick = () => this.stopTimer();
    document.getElementById("studentRecord").onclick = () => this.toggleRecording();
    document.querySelectorAll(".confidence-btn").forEach(button => button.onclick = () => {
      Progress.setConfidence(button.dataset.level);
      document.querySelectorAll(".confidence-btn").forEach(x => x.classList.remove("active"));
      button.classList.add("active");
    });
    document.querySelectorAll("[data-self]").forEach(input => input.oninput = () => {
      document.getElementById(input.dataset.self.replace(/\s/g,"") + "Value").textContent = input.value + "/5";
    });
    document.getElementById("completeLesson").onclick = () => {
      const scores = {};
      document.querySelectorAll("[data-self]").forEach(input => scores[input.dataset.self] = Number(input.value));
      Progress.saveAssessment(lessonProgressId, scores, document.getElementById("studentFeedback").value);
      Progress.complete(lessonProgressId);
      this.updateProgress();
      this.render();
      this.toast("Lesson marked complete.");
    };
    if (document.getElementById("readBible")) document.getElementById("readBible").onclick = () => this.speak("Do not be afraid. I bring you good news that will cause great joy for all the people.");
    if (document.getElementById("checkStory")) {
      document.getElementById("checkStory").onclick = () => this.checkStory();
      document.querySelectorAll("#storyBoard .story-card button").forEach(card => {
        card.onclick = () => {
          const selected = document.querySelector("#storyBoard .selected-card");
          if (!selected) {
            card.classList.add("selected-card");
            return;
          }
          if (selected === card) {
            card.classList.remove("selected-card");
            return;
          }
          const selectedText = selected.textContent;
          const selectedOrder = selected.dataset.order;
          selected.textContent = card.textContent;
          selected.dataset.order = card.dataset.order;
          card.textContent = selectedText;
          card.dataset.order = selectedOrder;
          selected.classList.remove("selected-card");
          document.querySelectorAll("#storyBoard .story-card").forEach(box => box.style.borderColor = "");
        };
      });
    }
  },

  checkStory() {
    const cards = [...document.querySelectorAll("#storyBoard .story-card button")];
    cards.forEach((card, i) => card.closest(".story-card").style.borderColor = Number(card.dataset.order) === i ? "#4a9f73" : "#bd3d43");
    document.getElementById("storyResult").textContent = cards.every((card,i) => Number(card.dataset.order) === i) ? "Excellent — the story is in the correct order." : "Try again: begin with Mary and Joseph.";
  },

  speak(text, language = "en-US") {
    if (!("speechSynthesis" in window)) { this.toast("Text-to-speech is not available in this browser."); return; }
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = .82;
    speechSynthesis.speak(utterance);
  },

  updateStudentTimer() {
    const el = document.getElementById("studentTimer");
    if (!el) return;
    const m = Math.floor(this.state.timerSeconds / 60);
    const s = this.state.timerSeconds % 60;
    el.textContent = `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  },
  startStudentTimer() {
    this.stopTimer(false);
    this.state.timerId = setInterval(() => {
      if (this.state.timerSeconds <= 0) { this.stopTimer(); this.toast("Speaking time complete."); return; }
      this.state.timerSeconds--;
      this.updateStudentTimer();
    },1000);
  },
  stopTimer(reset = true) {
    clearInterval(this.state.timerId);
    this.state.timerId = null;
  },

  async toggleRecording(buttonId = "studentRecord", statusId = "recordingStatus") {
    if (this.state.recorder && this.state.recorder.state === "recording") {
      this.state.recorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !window.MediaRecorder) { this.toast("Recording is not available in this browser."); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.state.chunks = [];
      this.state.recorder = new MediaRecorder(stream);
      this.state.recordingButtonId = buttonId;
      this.state.recordingStatusId = statusId;
      this.state.recorder.ondataavailable = event => { if (event.data.size) this.state.chunks.push(event.data); };
      this.state.recorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        const status = document.getElementById(this.state.recordingStatusId);
        if (status) status.textContent = "Recording saved for this session.";
        this.state.chunks = [];
        const button = document.getElementById(this.state.recordingButtonId);
        if (button) button.textContent = button.dataset.recordStart || (this.state.recordingButtonId === "challengeRecord" ? "Record your speaking practice" : "Start speaking practice recording");
      };
      this.state.recorder.start();
      const status = document.getElementById(statusId);
      if (status) status.textContent = "● Recording...";
      const button = document.getElementById(buttonId);
      if (button) button.textContent = button.dataset.recordStop || "Stop recording";
    } catch (_) {
      this.toast("Microphone permission was not granted.");
    }
  },

  updateProgress() {
    const data = Progress.load();
    const count = lessons.filter((_, i) => data.completed[this.progressId(i)]).length;
    const percent = Math.round(count / lessons.length * 100);
    document.getElementById("coursePercent").textContent = percent + "%";
    document.getElementById("courseProgress").style.width = percent + "%";
    document.getElementById("completedCount").textContent = `${count} of ${lessons.length} lessons complete`;
  },

  toast(message) {
    const el = document.getElementById("toast");
    el.textContent = message;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2600);
  }
};

window.addEventListener("DOMContentLoaded", () => App.init());
