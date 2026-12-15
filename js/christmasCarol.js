const ChristmasCarol = {
  progressKey: "christmasCarolPresentation",
  flashcardIndex: 0,
  projectTimerId: null,
  stories: [
    {
      id: "carol-1",
      progressId: 2,
      videoId: "n-QmoE2yJBI",
      title: "A Christmas Carol Part 1: Scrooge Meets the Ghost of Jacob Marley | Christmas Stories for Kids",
      navTitle: "Carol 1 · Scrooge and Marley",
      focus: "Scrooge, Fred, Bob Cratchit and Jacob Marley",
      summary: "Meet Scrooge, see how he treats people on Christmas Eve, and watch Marley’s ghost warn him.",
      vocabulary: [
        { word: "miser", ipa: "/ˈmaɪzə(r)/", meaning: "người keo kiệt", definition: "A person who does not like spending money.", example: "Scrooge is a miser who cares too much about money.", visual: "🪙" },
        { word: "clerk", ipa: "/klɑːk/", meaning: "nhân viên văn phòng", definition: "A person who works in an office and keeps records.", example: "Bob Cratchit is a clerk in Scrooge’s office.", visual: "📒" },
        { word: "counting house", ipa: "/ˈkaʊntɪŋ haʊs/", meaning: "văn phòng kế toán", definition: "An office where people manage money and business records.", example: "Scrooge works in a counting house.", visual: "🏢" },
        { word: "Christmas Eve", ipa: "/ˌkrɪsməs ˈiːv/", meaning: "đêm Giáng sinh", definition: "The evening before Christmas Day.", example: "The story begins on Christmas Eve.", visual: "🌙" },
        { word: "charity", ipa: "/ˈtʃærəti/", meaning: "việc từ thiện", definition: "Help, often money, for people who need it.", example: "Visitors ask Scrooge to give money to charity.", visual: "🤝" },
        { word: "refuse", ipa: "/rɪˈfjuːz/", meaning: "từ chối", definition: "To say no to a request or offer.", example: "Scrooge refuses Fred’s invitation.", visual: "🙅" },
        { word: "chain", ipa: "/tʃeɪn/", meaning: "sợi dây xích", definition: "A line of connected metal rings.", example: "Marley’s ghost appears with a chain.", visual: "⛓️" },
        { word: "warn", ipa: "/wɔːn/", meaning: "cảnh báo", definition: "To tell someone about danger or a problem.", example: "Marley comes to warn Scrooge.", visual: "⚠️" }
      ],
      questions: [
        { q: "Who is Jacob Marley to Scrooge?", options: ["His former business partner", "His nephew", "His clerk"], answer: 0, why: "Marley was Scrooge’s business partner." },
        { q: "What do the charity visitors ask Scrooge to do?", options: ["Give help to people in need", "Close his office", "Visit Fred"], answer: 0, why: "They ask Scrooge to support people who are poor." },
        { q: "How does Scrooge respond to Fred’s invitation?", options: ["He accepts happily", "He refuses it", "He asks Bob to go"], answer: 1, why: "Scrooge refuses Fred’s Christmas invitation." },
        { q: "Who appears to Scrooge at home?", options: ["The Ghost of Jacob Marley", "The Ghost of Christmas Past", "Tiny Tim"], answer: 0, why: "Marley’s ghost visits Scrooge." },
        { q: "Why does Marley visit Scrooge?", options: ["To warn him", "To ask for a job", "To invite him to dinner"], answer: 0, why: "Marley warns Scrooge about the spirits who will visit him." }
      ],
      blanks: [
        { before: "A person who hates spending money can be called a", answer: "miser" },
        { before: "Bob Cratchit works as a", answer: "clerk" },
        { before: "The evening before Christmas Day is", answer: "Christmas Eve" },
        { before: "Scrooge may say no to Fred’s invitation. He can", answer: "refuse" },
        { before: "Marley visits Scrooge to", answer: "warn" }
      ],
      speaking: [
        "Describe Scrooge at the beginning of the story.",
        "What happens when Fred invites Scrooge to Christmas dinner?",
        "What do the charity visitors ask Scrooge to do?",
        "Describe Marley’s visit. What does he want Scrooge to understand?",
        "What do you think about the way Scrooge treats other people?"
      ],
      starters: ["At the beginning…", "Scrooge is… because…", "Fred invites him to…", "Then Marley’s ghost…", "I think Scrooge should…"],
      retellStarter: "First, Scrooge… Then… On Christmas Eve… Finally, Marley’s ghost…",
      presentationPrompts: {
        title: "A Christmas Carol: Scrooge and Marley",
        characters: "Scrooge, Fred, Bob Cratchit, Jacob Marley",
        events: "Scrooge’s day · Fred’s invitation · the charity request · Marley’s visit",
        lesson: "How can a person’s choices affect other people?"
      }
    },
    {
      id: "carol-2",
      progressId: 4,
      videoId: "p5SIylUeeHw",
      title: "A Christmas Carol Part 2: The Ghost of Christmas Past | Christmas Stories for Kids | Rosie & Theo",
      navTitle: "Carol 2 · Christmas Past",
      focus: "Scrooge’s memories and the Ghost of Christmas Past",
      summary: "Follow Scrooge as the first spirit takes him back to important memories from his earlier life.",
      vocabulary: [
        { word: "spirit", ipa: "/ˈspɪrɪt/", meaning: "linh hồn", definition: "A ghost or supernatural being.", example: "A spirit takes Scrooge into the past.", visual: "👻" },
        { word: "memory", ipa: "/ˈmeməri/", meaning: "ký ức", definition: "Something you remember from the past.", example: "The spirit shows Scrooge a memory from his youth.", visual: "💭" },
        { word: "lonely", ipa: "/ˈləʊnli/", meaning: "cô đơn", definition: "Sad because you are alone or have few friends.", example: "Scrooge remembers feeling lonely as a boy.", visual: "🌨️" },
        { word: "orphan", ipa: "/ˈɔːfən/", meaning: "trẻ mồ côi", definition: "A child whose parents have died.", example: "The story shows Scrooge as a lonely boy.", visual: "🧒" },
        { word: "apprentice", ipa: "/əˈprentɪs/", meaning: "người học nghề", definition: "A person who learns a job from an experienced worker.", example: "Scrooge remembers his time as an apprentice.", visual: "🛠️" },
        { word: "joyful", ipa: "/ˈdʒɔɪfəl/", meaning: "vui mừng", definition: "Very happy.", example: "Scrooge remembers a joyful Christmas party.", visual: "🎉" },
        { word: "regret", ipa: "/rɪˈɡret/", meaning: "sự hối tiếc", definition: "A sad feeling about something you did or did not do.", example: "Scrooge feels regret when he sees his past.", visual: "💧" },
        { word: "farewell", ipa: "/ˌfeəˈwel/", meaning: "lời tạm biệt", definition: "A way to say goodbye, often for a long time.", example: "A farewell can be difficult when people care about each other.", visual: "👋" }
      ],
      questions: [
        { q: "Which spirit visits Scrooge in this lesson?", options: ["The Ghost of Christmas Past", "The Ghost of Jacob Marley", "The Ghost of Christmas Yet to Come"], answer: 0, why: "This episode is about the Ghost of Christmas Past." },
        { q: "What does the spirit show Scrooge?", options: ["Memories from his earlier life", "A map of London", "A letter from Bob"], answer: 0, why: "The spirit takes Scrooge to memories from his past." },
        { q: "How does young Scrooge feel when he is alone?", options: ["Lonely", "Angry with Fred", "Proud of his money"], answer: 0, why: "The story shows Scrooge as a lonely boy." },
        { q: "What does Scrooge remember about Fezziwig?", options: ["A happy Christmas party", "A visit from Marley", "A trip to the future"], answer: 0, why: "Scrooge remembers his old employer’s joyful Christmas party." },
        { q: "What feeling does Scrooge begin to have about his past?", options: ["Regret", "Boredom", "Excitement about money"], answer: 0, why: "Seeing his memories makes Scrooge feel regret." }
      ],
      blanks: [
        { before: "A ghost or supernatural being is a", answer: "spirit" },
        { before: "Something you remember is a", answer: "memory" },
        { before: "A person who feels sad because they are alone may feel", answer: "lonely" },
        { before: "A young person learning a job is an", answer: "apprentice" },
        { before: "A sad feeling about a past choice is", answer: "regret" }
      ],
      speaking: [
        "Describe one memory that the spirit shows Scrooge.",
        "How does Scrooge feel when he sees his younger self?",
        "What makes Fezziwig’s party joyful?",
        "Why might Scrooge regret some of his choices?",
        "Which memory in the video is most important to Scrooge? Why?"
      ],
      starters: ["The Ghost of Christmas Past shows…", "When Scrooge was young…", "He remembers…", "This makes him feel…", "I think this memory matters because…"],
      retellStarter: "The first spirit takes Scrooge to… First, he sees… After that… The memory makes him…",
      presentationPrompts: {
        title: "A Christmas Carol: Scrooge’s Past",
        characters: "Scrooge · the Ghost of Christmas Past · people from Scrooge’s memories",
        events: "The spirit arrives · Scrooge sees his younger self · memories from his past",
        lesson: "What can memories teach us about our choices?"
      }
    },
    {
      id: "carol-3",
      progressId: 5,
      videoId: "pyN3MtjAbJ4",
      title: "A Christmas Carol, Part 3: Tiny Tim's Christmas | Christmas Stories for Kids | Rosie & Theo",
      navTitle: "Carol 3 · Tiny Tim",
      focus: "The Cratchit family and Tiny Tim",
      summary: "See Christmas with the Cratchit family and learn why Tiny Tim makes such an impression on Scrooge.",
      vocabulary: [
        { word: "Tiny Tim", ipa: "/ˌtaɪni ˈtɪm/", meaning: "bé Tim", definition: "The nickname of Bob Cratchit’s young son.", example: "Tiny Tim is part of the Cratchit family.", visual: "🧒" },
        { word: "Cratchit family", ipa: "/ˈkrætʃɪt ˈfæməli/", meaning: "gia đình Cratchit", definition: "Bob Cratchit and his family in the story.", example: "The Cratchit family celebrates Christmas together.", visual: "👨‍👩‍👧‍👦" },
        { word: "supper", ipa: "/ˈsʌpə(r)/", meaning: "bữa tối", definition: "An evening meal.", example: "The family shares their Christmas supper.", visual: "🍲" },
        { word: "poor", ipa: "/pɔː(r)/", meaning: "nghèo", definition: "Having little money or few possessions.", example: "The Cratchit family has little money.", visual: "🪙" },
        { word: "grateful", ipa: "/ˈɡreɪtfəl/", meaning: "biết ơn", definition: "Feeling thankful for something.", example: "The family is grateful to be together.", visual: "🙏" },
        { word: "generous", ipa: "/ˈdʒenərəs/", meaning: "hào phóng", definition: "Happy to give or share with other people.", example: "A generous person thinks about other people.", visual: "🎁" },
        { word: "gather", ipa: "/ˈɡæðə(r)/", meaning: "tụ họp", definition: "To come together in one place.", example: "The family gathers for Christmas.", visual: "🫂" },
        { word: "hope", ipa: "/həʊp/", meaning: "hy vọng", definition: "A feeling that something good can happen.", example: "Tiny Tim gives Scrooge a reason to hope.", visual: "⭐" }
      ],
      questions: [
        { q: "Who is Tiny Tim?", options: ["Bob Cratchit’s son", "Scrooge’s nephew", "Marley’s clerk"], answer: 0, why: "Tiny Tim is Bob Cratchit’s young son." },
        { q: "Which family does Scrooge see celebrating Christmas?", options: ["The Cratchit family", "The Fezziwig family", "Marley’s family"], answer: 0, why: "The Ghost of Christmas Present shows Scrooge the Cratchit family." },
        { q: "What does the family share?", options: ["A Christmas meal", "Scrooge’s office", "A business letter"], answer: 0, why: "The family gathers for Christmas supper." },
        { q: "How does the Cratchit family celebrate despite having little money?", options: ["They enjoy being together", "They buy Scrooge’s business", "They leave London"], answer: 0, why: "Their family warmth matters more than having a lot of money." },
        { q: "What does Scrooge begin to understand?", options: ["Other people’s lives matter", "Money solves every problem", "Christmas should be cancelled"], answer: 0, why: "Seeing Tiny Tim and the Cratchits helps Scrooge care about others." }
      ],
      blanks: [
        { before: "Bob Cratchit’s young son is called", answer: "Tiny Tim" },
        { before: "A family evening meal is", answer: "supper" },
        { before: "Having little money means being", answer: "poor" },
        { before: "Feeling thankful means feeling", answer: "grateful" },
        { before: "To come together in one place is to", answer: "gather" }
      ],
      speaking: [
        "Describe the Cratchit family’s Christmas.",
        "What do you learn about Tiny Tim from the video?",
        "How can people be happy when they do not have much money?",
        "What does Scrooge learn from seeing the Cratchits?",
        "Which is more important at Christmas: expensive gifts or time together? Explain your opinion."
      ],
      starters: ["The Cratchit family…", "Tiny Tim is…", "They celebrate by…", "Scrooge learns that…", "In my opinion…"],
      retellStarter: "The Ghost of Christmas Present shows Scrooge… The family… Tiny Tim… Scrooge begins to…",
      presentationPrompts: {
        title: "A Christmas Carol: Tiny Tim and the Cratchits",
        characters: "Scrooge · Bob Cratchit · Tiny Tim · the Cratchit family",
        events: "Scrooge sees the family · they gather for supper · Tiny Tim’s story",
        lesson: "Why are care and time together important?"
      }
    },
    {
      id: "carol-4",
      progressId: 6,
      videoId: "KbkoREy6pOw",
      title: "A Christmas Carol | Part 4: The Last Spirit and Christmas Morning",
      navTitle: "Carol 4 · Christmas Morning",
      focus: "The last spirit, Scrooge’s future and Christmas morning",
      summary: "Watch Scrooge face the future and see how he behaves after waking on Christmas morning.",
      vocabulary: [
        { word: "future", ipa: "/ˈfjuːtʃə(r)/", meaning: "tương lai", definition: "The time that is still to come.", example: "The last spirit shows Scrooge a possible future.", visual: "🔮" },
        { word: "grave", ipa: "/ɡreɪv/", meaning: "ngôi mộ", definition: "A place in the ground where a dead person is buried.", example: "Scrooge sees a grave in the future.", visual: "🪦" },
        { word: "silent", ipa: "/ˈsaɪlənt/", meaning: "im lặng", definition: "Making no sound.", example: "The silent spirit does not speak to Scrooge.", visual: "🤫" },
        { word: "promise", ipa: "/ˈprɒmɪs/", meaning: "lời hứa", definition: "Words that show you will do something.", example: "Scrooge promises to change.", visual: "🤞" },
        { word: "change", ipa: "/tʃeɪndʒ/", meaning: "thay đổi", definition: "To become different or make something different.", example: "Scrooge decides to change the way he lives.", visual: "🔄" },
        { word: "spare", ipa: "/speə(r)/", meaning: "tha, cứu", definition: "To save someone from harm or trouble.", example: "Scrooge asks to be spared from the future he sees.", visual: "🕊️" },
        { word: "celebrate", ipa: "/ˈselɪbreɪt/", meaning: "ăn mừng", definition: "To do something enjoyable for a special day.", example: "Scrooge is ready to celebrate Christmas.", visual: "🎄" },
        { word: "kindness", ipa: "/ˈkaɪndnəs/", meaning: "lòng tốt", definition: "The quality of being caring and helpful.", example: "Scrooge shows kindness to people around him.", visual: "❤️" }
      ],
      questions: [
        { q: "What does the last spirit show Scrooge?", options: ["A possible future", "His school classroom", "A map of the city"], answer: 0, why: "The last spirit shows Scrooge what may happen in the future." },
        { q: "What does Scrooge see that makes him afraid?", options: ["His grave", "A Christmas tree", "A counting house"], answer: 0, why: "Scrooge sees a grave connected to his future." },
        { q: "What does Scrooge ask for?", options: ["A chance to change", "More money", "A new office"], answer: 0, why: "Scrooge wants the chance to change his life." },
        { q: "When does Scrooge wake up?", options: ["Christmas morning", "New Year’s Eve", "The next summer"], answer: 0, why: "He wakes on Christmas morning." },
        { q: "How does Scrooge behave after he wakes?", options: ["He is joyful and generous", "He becomes more selfish", "He leaves London"], answer: 0, why: "Scrooge changes and treats people with kindness." }
      ],
      blanks: [
        { before: "The time that is still to come is the", answer: "future" },
        { before: "A place where a dead person is buried is a", answer: "grave" },
        { before: "Scrooge makes a", answer: "promise" },
        { before: "To become different is to", answer: "change" },
        { before: "Doing something enjoyable for a special day is to", answer: "celebrate" }
      ],
      speaking: [
        "Describe what the last spirit shows Scrooge.",
        "How does Scrooge feel when he sees the future?",
        "What does Scrooge promise to do?",
        "How is Scrooge different on Christmas morning?",
        "Do you believe people can change? Give a reason or an example."
      ],
      starters: ["The last spirit shows…", "Scrooge feels… because…", "He promises to…", "On Christmas morning…", "I believe people can change because…"],
      retellStarter: "First, the last spirit… Scrooge sees… He asks… When he wakes on Christmas morning…",
      presentationPrompts: {
        title: "A Christmas Carol: Scrooge Changes",
        characters: "Scrooge · the last spirit · people Scrooge meets on Christmas morning",
        events: "The last spirit arrives · Scrooge sees the future · Christmas morning",
        lesson: "What does Scrooge’s change teach us?"
      }
    }
  ],

  render(storyIndex) {
    const story = this.stories[storyIndex];
    if (!story) return;
    const saved = Progress.getLesson(story.progressId);
    this.flashcardIndex = 0;
    const meaningOrder = story.vocabulary.map((_, index) => (index + 3) % story.vocabulary.length);

    document.getElementById("app").innerHTML = `
      <div class="carol-page">
        <header class="lesson-header">
          <div>
            <div class="eyebrow">CHRISTMAS CAROL · STORY ${storyIndex + 1} OF 4</div>
            <h1>${story.title}</h1>
            <p class="lesson-subtitle">${story.summary}</p>
            <p class="carol-focus"><strong>Story focus:</strong> ${story.focus}</p>
          </div>
          <span class="level-badge">A2–B1</span>
        </header>

        <section class="card carol-video-section" aria-labelledby="carolVideoHeading">
          <div class="section-label"><span>▶</span> Watch the video</div>
          <h2 id="carolVideoHeading">${story.title}</h2>
          <div class="video-frame carol-video"><iframe src="https://www.youtube-nocookie.com/embed/${story.videoId}" title="${story.title}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
          <p class="carol-source">Video source: <a href="https://www.youtube.com/watch?v=${story.videoId}" target="_blank" rel="noopener noreferrer">Rosie &amp; Theo Storytime · part ${storyIndex + 1} of 4 ↗</a></p>
          <ol class="carol-watch-steps"><li>Watch once for the main idea.</li><li>Watch again and notice the people and events.</li><li>Use the story words below to help you retell it.</li><li>Write your own notes; do not copy a full script.</li></ol>
        </section>

        <section class="card carol-vocabulary" aria-labelledby="carolVocabularyHeading">
          <div class="part-heading"><span>${story.vocabulary.length} WORDS</span><h2 id="carolVocabularyHeading">Learn vocabulary</h2></div>
          <p class="carol-intro">Each word is chosen for this part of the story. Listen, read the Vietnamese meaning and make your own example too.</p>
          <div class="carol-vocab-grid">${story.vocabulary.map((item, index) => `
            <article class="carol-word-card">
              <div class="carol-word-heading"><span class="carol-word-visual" aria-hidden="true">${item.visual}</span><div class="carol-word-copy"><h3>${item.word}</h3><span class="carol-ipa">${item.ipa}</span></div><button type="button" class="carol-audio" data-carol-speak="${item.word}" aria-label="Listen to ${item.word}">▶</button></div>
              <p class="carol-meaning" lang="vi">${item.meaning}</p>
              <div class="carol-detail"><p><strong>Simple English:</strong> ${item.definition}</p><p><strong>Example:</strong> ${item.example}</p></div>
              <button type="button" class="carol-flash-open" data-open-flashcard="${index}">Practise this flashcard</button>
            </article>`).join("")}</div>
        </section>

        <section class="card carol-flashcards" aria-labelledby="flashcardsHeading">
          <div class="part-heading"><span>FLIP &amp; REMEMBER</span><h2 id="flashcardsHeading">Interactive flashcards</h2></div>
          <p>Think of the meaning first. Tap the card to check, then move to the next word.</p>
          <div class="carol-flashcard-stage">
            <button type="button" id="carolFlashcard" class="carol-flashcard" aria-pressed="false"></button>
          </div>
          <div class="carol-question-controls"><button type="button" class="secondary-btn" id="previousFlashcard">← Previous word</button><span id="flashcardCount" aria-live="polite"></span><button type="button" class="primary" id="nextFlashcard">Next word →</button></div>
        </section>

        <section class="card carol-activity" aria-labelledby="understandingHeading">
          <div class="part-heading"><span>5 QUESTIONS</span><h2 id="understandingHeading">Check understanding</h2></div>
          <p>Choose the best answer about this video.</p>
          <div class="carol-mcq-list">${story.questions.map((question, index) => `
            <fieldset class="carol-mcq" data-question="${index}" data-answer="${question.answer}" data-explanation="${question.why}">
              <legend>${index + 1}. ${question.q}</legend>
              <div>${question.options.map((option, optionIndex) => `<label><input type="radio" name="${story.id}-q${index}" value="${optionIndex}"> ${option}</label>`).join("")}</div>
              <p class="carol-mcq-feedback" aria-live="polite"></p>
            </fieldset>`).join("")}</div>
          <button type="button" class="primary carol-check-button" id="checkCarolQuestions">Check questions</button>
          <p class="carol-result" id="questionResult" role="status" aria-live="polite"></p>
        </section>

        <section class="card carol-activity" aria-labelledby="fillHeading">
          <div class="part-heading"><span>ACTIVITY A</span><h2 id="fillHeading">Fill in the blanks</h2></div>
          <p>Choose the word that completes each sentence.</p>
          <div class="carol-word-bank"><strong>Word bank:</strong> ${story.vocabulary.map(item => `<span>${item.word}</span>`).join("")}</div>
          <ol class="carol-fill-list">${story.blanks.map((item, index) => `
            <li>${item.before} <select data-blank="${index}" aria-label="Answer for sentence ${index + 1}"><option value="">Choose a word</option>${story.vocabulary.map(word => `<option value="${word.word}">${word.word}</option>`).join("")}</select>.</li>`).join("")}</ol>
          <button type="button" class="primary" id="checkCarolBlanks">Check answers</button>
          <p class="carol-result" id="blankResult" role="status" aria-live="polite"></p>
        </section>

        <section class="card carol-activity" aria-labelledby="matchHeading">
          <div class="part-heading"><span>ACTIVITY B</span><h2 id="matchHeading">Match the vocabulary</h2></div>
          <p>Choose the simple English meaning for each word.</p>
          <div class="carol-match-list">${story.vocabulary.map((item, index) => `
            <label class="carol-match-row"><strong>${item.word}</strong><select data-match="${index}" aria-label="Meaning of ${item.word}"><option value="">Choose a meaning</option>${meaningOrder.map(optionIndex => `<option value="${optionIndex}">${story.vocabulary[optionIndex].definition}</option>`).join("")}</select></label>`).join("")}</div>
          <button type="button" class="primary" id="checkCarolMatches">Check matches</button>
          <p class="carol-result" id="matchResult" role="status" aria-live="polite"></p>
        </section>

        <section class="card carol-speaking" aria-labelledby="talkHeading">
          <div class="part-heading"><span>SPEAKING PRACTICE</span><h2 id="talkHeading">Tell the story in your own words</h2></div>
          <p>Answer these questions aloud. Use the sentence starters when you need help.</p>
          <ol class="carol-speak-prompts">${story.speaking.map(prompt => `<li>${prompt}</li>`).join("")}</ol>
          <div class="carol-starter-box"><strong>Useful sentence starters</strong><ul>${story.starters.map(start => `<li>${start}</li>`).join("")}</ul></div>
          <label class="carol-answer-label" for="carolRetellNotes">Retelling notes (keywords, not a script)</label>
          <textarea id="carolRetellNotes" rows="4" placeholder="${story.retellStarter}"></textarea>
          <div class="record-row carol-record"><button type="button" class="secondary-btn" id="carolRetellRecord" data-record-start="Record your retelling">Record your retelling</button></div>
          <div class="recording-status" id="carolRetellStatus" role="status"></div>
        </section>

        <section class="card carol-presentation-prep" aria-labelledby="prepHeading">
          <div class="part-heading"><span>PREPARE TO PRESENT</span><h2 id="prepHeading">Plan your short presentation</h2></div>
          <p>Complete the notes in your own words. These prompts help you plan; they are not a speech to memorise.</p>
          ${this.renderPresentationFields(story)}
        </section>

        <div class="carol-course-nav"><button type="button" class="secondary-btn" data-lesson-nav="${storyIndex === 0 ? 0 : storyIndex}">← ${storyIndex === 0 ? "Course home" : "Previous lesson"}</button>${storyIndex < 3 ? `<button type="button" class="primary" data-lesson-nav="${storyIndex + 2}">Next Carol story →</button>` : `<button type="button" class="primary" data-lesson-nav="5">Go to final project →</button>`}</div>
        <div class="carol-complete-row"><button type="button" id="completeCarolLesson" class="primary complete-btn ${saved.completed ? "done" : ""}">${saved.completed ? "✓ Lesson completed" : "Mark lesson complete"}</button></div>
      </div>`;

    this.loadPresentationFields(story);
    this.bindLesson(story, storyIndex);
    this.showFlashcard(story);
  },

  renderPresentationFields(story) {
    const fields = [
      ["title", "Presentation title", "Give your talk a title."],
      ["introduction", "Introduction", "Introduce the story to your audience."],
      ["characters", "Main characters", story.presentationPrompts.characters],
      ["events", "Important events", story.presentationPrompts.events],
      ["story", "What happened in the story?", "Retell the main events in order."],
      ["lesson", "What did you learn from the story?", story.presentationPrompts.lesson],
      ["conclusion", "Conclusion", "Finish your talk and thank the audience."]
    ];
    const starters = [
      "My presentation is about…",
      "Today, I’d like to tell you about…",
      "The main characters are…",
      "First… After that… Finally…",
      "In this story…",
      "This story teaches me…",
      "Thank you for listening."
    ];
    return `<div class="carol-prep-grid">${fields.map(([id, label, prompt], index) => `
      <label class="carol-prep-field"><strong>${label}</strong><span>${prompt}</span><small>Sentence starter: ${starters[index]}</small><textarea rows="${id === "story" || id === "events" ? 4 : 2}" data-prep="${id}" placeholder="${starters[index]}"></textarea></label>`).join("")}</div>`;
  },

  loadPresentationFields(story) {
    const saved = this.readSaved();
    const fields = saved.stories && saved.stories[story.id] ? saved.stories[story.id] : {};
    document.querySelectorAll("[data-prep]").forEach(field => {
      field.value = fields[field.dataset.prep] || "";
      field.addEventListener("input", () => {
        const data = this.readSaved();
        if (!data.stories) data.stories = {};
        if (!data.stories[story.id]) data.stories[story.id] = {};
        data.stories[story.id][field.dataset.prep] = field.value;
        this.writeSaved(data);
      });
    });
    const retell = document.getElementById("carolRetellNotes");
    retell.value = fields.retell || "";
    retell.addEventListener("input", () => {
      const data = this.readSaved();
      if (!data.stories) data.stories = {};
      if (!data.stories[story.id]) data.stories[story.id] = {};
      data.stories[story.id].retell = retell.value;
      this.writeSaved(data);
    });
  },

  bindLesson(story, storyIndex) {
    document.querySelectorAll("[data-carol-speak]").forEach(button => button.onclick = () => App.speak(button.dataset.carolSpeak));
    document.querySelectorAll("[data-open-flashcard]").forEach(button => button.onclick = () => {
      this.flashcardIndex = Number(button.dataset.openFlashcard);
      this.showFlashcard(story);
      document.getElementById("carolFlashcard").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    document.getElementById("carolFlashcard").onclick = () => this.flipFlashcard(story);
    document.getElementById("previousFlashcard").onclick = () => {
      this.flashcardIndex = (this.flashcardIndex + story.vocabulary.length - 1) % story.vocabulary.length;
      this.showFlashcard(story);
    };
    document.getElementById("nextFlashcard").onclick = () => {
      this.flashcardIndex = (this.flashcardIndex + 1) % story.vocabulary.length;
      this.showFlashcard(story);
    };
    document.querySelectorAll(".carol-mcq input").forEach(input => input.onchange = () => {
      const field = input.closest(".carol-mcq");
      const feedback = field.querySelector(".carol-mcq-feedback");
      feedback.className = `carol-mcq-feedback ${Number(input.value) === Number(field.dataset.answer) ? "correct" : "incorrect"}`;
      feedback.textContent = Number(input.value) === Number(field.dataset.answer) ? `Correct! ${field.dataset.explanation}` : `Try again. ${field.dataset.explanation}`;
    });
    document.getElementById("checkCarolQuestions").onclick = () => this.checkQuestions();
    document.getElementById("checkCarolBlanks").onclick = () => this.checkSelects("blank", story, "blankResult");
    document.getElementById("checkCarolMatches").onclick = () => this.checkSelects("match", story, "matchResult");
    document.getElementById("carolRetellRecord").onclick = () => App.toggleRecording("carolRetellRecord", "carolRetellStatus");
    document.querySelectorAll("[data-lesson-nav]").forEach(button => button.onclick = () => App.goToLesson(Number(button.dataset.lessonNav)));
    document.getElementById("completeCarolLesson").onclick = () => {
      Progress.complete(story.progressId);
      App.updateProgress();
      App.renderNav();
      const button = document.getElementById("completeCarolLesson");
      button.textContent = "✓ Lesson completed";
      button.classList.add("done");
      App.toast("Lesson marked complete.");
    };
  },

  showFlashcard(story) {
    const item = story.vocabulary[this.flashcardIndex];
    const card = document.getElementById("carolFlashcard");
    if (!card || !item) return;
    card.dataset.flipped = "false";
    card.setAttribute("aria-pressed", "false");
    card.innerHTML = `<span class="carol-flash-label">WORD ${this.flashcardIndex + 1} OF ${story.vocabulary.length} · TAP TO REVEAL</span><strong>${item.word}</strong><span class="carol-flash-ipa">${item.ipa}</span>`;
    document.getElementById("flashcardCount").textContent = `${this.flashcardIndex + 1} / ${story.vocabulary.length}`;
  },

  flipFlashcard(story) {
    const item = story.vocabulary[this.flashcardIndex];
    const card = document.getElementById("carolFlashcard");
    const flipped = card.dataset.flipped === "true";
    card.dataset.flipped = String(!flipped);
    card.setAttribute("aria-pressed", String(!flipped));
    card.innerHTML = flipped
      ? `<span class="carol-flash-label">WORD ${this.flashcardIndex + 1} OF ${story.vocabulary.length} · TAP TO REVEAL</span><strong>${item.word}</strong><span class="carol-flash-ipa">${item.ipa}</span>`
      : `<span class="carol-flash-label">MEANING · TAP TO HIDE</span><strong lang="vi">${item.meaning}</strong><span>${item.definition}</span>`;
  },

  checkQuestions() {
    const fields = [...document.querySelectorAll(".carol-mcq")];
    let score = 0;
    fields.forEach(field => {
      const selected = field.querySelector("input:checked");
      const correct = selected && Number(selected.value) === Number(field.dataset.answer);
      if (correct) score++;
      field.classList.toggle("carol-question-correct", Boolean(correct));
      field.classList.toggle("carol-question-incorrect", Boolean(selected) && !correct);
    });
    const unanswered = fields.filter(field => !field.querySelector("input:checked")).length;
    document.getElementById("questionResult").textContent = unanswered
      ? `You answered ${score} of ${fields.length} correctly. Choose an answer for each question.`
      : `Your score: ${score}/${fields.length}. Review the explanations above.`;
  },

  checkSelects(type, story, resultId) {
    const selects = [...document.querySelectorAll(`[data-${type}]`)];
    let score = 0;
    selects.forEach((select, index) => {
      const correctIndex = type === "blank"
        ? story.vocabulary.findIndex(item => item.word === story.blanks[index].answer)
        : index;
      const correct = Number(select.value) === correctIndex || (type === "blank" && select.value === story.blanks[index].answer);
      select.classList.toggle("carol-correct", Boolean(select.value) && correct);
      select.classList.toggle("carol-incorrect", Boolean(select.value) && !correct);
      if (correct) score++;
    });
    const incomplete = selects.some(select => !select.value);
    document.getElementById(resultId).textContent = incomplete
      ? `You have ${score} correct. Complete every answer to see your full score.`
      : `Your score: ${score}/${selects.length}.`;
  },

  renderProject() {
    this.stopProjectTimer();
    const completeCount = this.stories.filter(story => Progress.getLesson(story.progressId).completed).length;
    const ready = completeCount === this.stories.length;
    const saved = this.readSaved();
    const project = saved.project || {};
    const selectedStoryId = project.storyId || this.stories[0].id;
    const selectedStory = this.stories.find(story => story.id === selectedStoryId) || this.stories[0];
    const projectComplete = Progress.getLesson(7).completed;

    document.getElementById("app").innerHTML = `
      <div class="carol-page carol-project">
        <header class="lesson-header">
          <div><div class="eyebrow">FINAL ACTIVITY · AFTER THE FOUR STORIES</div><h1>CHRISTMAS CAROL PRESENTATION</h1><p class="lesson-subtitle">Choose one story and prepare a short oral presentation in your own words.</p></div>
          <span class="level-badge">${ready ? "READY TO PRESENT" : `${completeCount} / 4 LESSONS`}</span>
        </header>
        <section class="card carol-project-progress" role="status">
          <div class="part-heading"><span>COURSE CHECK</span><h2>${ready ? "Your final project is ready" : "Complete all four story lessons first"}</h2></div>
          <div class="carol-project-checks">${this.stories.map((story, index) => `<div class="${Progress.getLesson(story.progressId).completed ? "is-done" : ""}"><span>${Progress.getLesson(story.progressId).completed ? "✓" : index + 1}</span>${story.navTitle}</div>`).join("")}</div>
          ${ready ? `<p>Choose one of the four stories below. The planning prompts will help you organise a talk without writing a speech to memorise.</p>` : `<p>Finish each lesson and mark it complete to unlock the presentation worksheet and speaking practice.</p><button type="button" class="primary" id="goToNextCarolLesson">Go to the next story lesson →</button>`}
        </section>
        ${ready ? `
          <section class="card" aria-labelledby="projectPlanHeading">
            <div class="part-heading"><span>PLANNING WORKSHEET</span><h2 id="projectPlanHeading">Choose and plan your story</h2></div>
            <label class="carol-project-select">Choose one story
              <select id="projectStory">${this.stories.map(story => `<option value="${story.id}" ${story.id === selectedStory.id ? "selected" : ""}>${story.title}</option>`).join("")}</select>
            </label>
            <div class="carol-project-fields">
              ${[
                ["title", "Presentation title", "My presentation is about…"],
                ["introduction", "Introduction", "Good morning. Today, I’d like to tell you about…"],
                ["characters", "Main characters", "The main characters are…"],
                ["events", "Important events", "First… Then… After that… Finally…"],
                ["story", "What happened in the story?", "In this story…"],
                ["lesson", "What I learned from the story", "This story teaches me…"],
                ["conclusion", "Conclusion", "To conclude… Thank you for listening."]
              ].map(([key, label, placeholder]) => `<label class="carol-prep-field"><strong>${label}</strong><textarea rows="${key === "events" || key === "story" ? 4 : 2}" data-project-field="${key}" placeholder="${placeholder}"></textarea></label>`).join("")}
            </div>
          </section>
          <section class="card carol-activity" aria-labelledby="reviewVocabularyHeading">
            <div class="part-heading"><span>VOCABULARY REVIEW</span><h2 id="reviewVocabularyHeading">Choose useful words for your talk</h2></div>
            <p>Review words from the story you selected. Use only the words that help explain your story.</p>
            <div class="carol-review-vocabulary">${selectedStory.vocabulary.map(item => `<div><span><strong>${item.word}</strong><small lang="vi">${item.meaning}</small></span><button type="button" class="carol-audio" data-project-speak="${item.word}" aria-label="Listen to ${item.word}">▶</button></div>`).join("")}</div>
          </section>
          <section class="card carol-speaking" aria-labelledby="projectSpeakHeading">
            <div class="part-heading"><span>SPEAKING PRACTICE</span><h2 id="projectSpeakHeading">Practise before you present</h2></div>
            <ol class="carol-speak-prompts"><li>Say your introduction without reading every word.</li><li>Use your outline to tell the main events in order.</li><li>Explain what the story means to you.</li><li>Finish with your conclusion and thank your audience.</li></ol>
            <div class="carol-starter-box"><strong>Useful sentence starters</strong><ul><li>Today, I’d like to tell you about…</li><li>The main characters are…</li><li>First… Then… After that… Finally…</li><li>My favourite part is… because…</li><li>This story teaches us that…</li><li>Thank you for listening.</li></ul></div>
            <div class="carol-project-timer"><strong id="projectTimer">02:00</strong><div><button type="button" class="primary" id="startProjectTimer">Start 2-minute practice</button><button type="button" class="secondary-btn" id="resetProjectTimer">Reset</button></div></div>
            <div class="record-row"><button type="button" class="secondary-btn" id="projectRecord" data-record-start="Record a practice presentation">Record a practice presentation</button></div>
            <div class="recording-status" id="projectRecordStatus" role="status"></div>
          </section>
          <section class="card carol-self-assessment" aria-labelledby="selfAssessmentHeading">
            <div class="part-heading"><span>SELF-ASSESSMENT</span><h2 id="selfAssessmentHeading">Before I present, I can…</h2></div>
            <div class="carol-checklist">${[
              "Introduce my chosen story and its characters.",
              "Explain the important events in order.",
              "Use story vocabulary correctly.",
              "Speak in my own words instead of memorising a script.",
              "Speak clearly and at a steady pace.",
              "Look at my audience and use a confident voice.",
              "Explain what I learned from the story.",
              "Finish with a clear conclusion."
            ].map((text, index) => `<label><input type="checkbox" data-project-check="${index}" ${project.checks && project.checks[index] ? "checked" : ""}><span>${text}</span></label>`).join("")}</div>
            <p id="projectChecklistProgress" class="carol-result" aria-live="polite"></p>
            <button type="button" class="primary complete-btn ${projectComplete ? "done" : ""}" id="completeProject">${projectComplete ? "✓ Presentation project complete" : "Mark presentation project complete"}</button>
          </section>` : ""}
      </div>`;

    if (!ready) {
      document.getElementById("goToNextCarolLesson").onclick = () => {
        const nextIndex = this.stories.findIndex(story => !Progress.getLesson(story.progressId).completed);
        App.goToLesson(nextIndex + 1);
      };
      return;
    }
    this.bindProject(project);
  },

  bindProject(project) {
    const storySelect = document.getElementById("projectStory");
    storySelect.addEventListener("change", () => {
      project.storyId = storySelect.value;
      this.writeProject(project);
      this.renderProject();
    });
    document.querySelectorAll("[data-project-field]").forEach(field => {
      field.value = project[field.dataset.projectField] || "";
      field.addEventListener("input", () => {
        project[field.dataset.projectField] = field.value;
        this.writeProject(project);
      });
    });
    document.querySelectorAll("[data-project-speak]").forEach(button => button.onclick = () => App.speak(button.dataset.projectSpeak));
    document.querySelectorAll("[data-project-check]").forEach(input => input.addEventListener("change", () => {
      if (!project.checks) project.checks = {};
      project.checks[input.dataset.projectCheck] = input.checked;
      this.writeProject(project);
      this.updateProjectChecklist();
    }));
    document.getElementById("projectRecord").onclick = () => App.toggleRecording("projectRecord", "projectRecordStatus");
    document.getElementById("completeProject").onclick = () => {
      const checked = document.querySelectorAll("[data-project-check]:checked").length;
      if (checked !== 8) {
        App.toast("Complete the self-assessment checklist before finishing.");
        return;
      }
      Progress.complete(7);
      App.updateProgress();
      App.renderNav();
      document.getElementById("completeProject").textContent = "✓ Presentation project complete";
      document.getElementById("completeProject").classList.add("done");
      App.toast("Presentation project marked complete.");
    };
    this.bindProjectTimer();
    this.updateProjectChecklist();
  },

  bindProjectTimer() {
    let seconds = 120;
    const display = document.getElementById("projectTimer");
    const update = () => {
      display.textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
    };
    document.getElementById("startProjectTimer").onclick = () => {
      clearInterval(this.projectTimerId);
      this.projectTimerId = setInterval(() => {
        if (seconds === 0) {
          clearInterval(this.projectTimerId);
          this.projectTimerId = null;
          App.toast("Speaking practice time is complete.");
          return;
        }
        seconds--;
        update();
      }, 1000);
    };
    document.getElementById("resetProjectTimer").onclick = () => {
      clearInterval(this.projectTimerId);
      this.projectTimerId = null;
      seconds = 120;
      update();
    };
  },

  stopProjectTimer() {
    clearInterval(this.projectTimerId);
    this.projectTimerId = null;
  },

  updateProjectChecklist() {
    const checked = document.querySelectorAll("[data-project-check]:checked").length;
    document.getElementById("projectChecklistProgress").textContent = `${checked} of 8 presentation skills checked.`;
  },

  readSaved() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.progressKey) || "{}");
      return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    } catch (error) {
      console.error("Could not read the Christmas Carol worksheet.", error);
      return {};
    }
  },

  writeSaved(data) {
    localStorage.setItem(this.progressKey, JSON.stringify(data));
  },

  writeProject(project) {
    const data = this.readSaved();
    data.project = project;
    this.writeSaved(data);
  }
};
