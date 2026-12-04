const Progress = {
  key: "christmasSpeakingAcademy",
  load() {
    try { return JSON.parse(localStorage.getItem(this.key)) || { completed: {}, scores: {}, feedback: {}, confidence: "beginner" }; }
    catch (_) { return { completed: {}, scores: {}, feedback: {}, confidence: "beginner" }; }
  },
  save(data) { localStorage.setItem(this.key, JSON.stringify(data)); },
  getLesson(id) {
    const data = this.load();
    return { completed: !!data.completed[id], scores: data.scores[id] || {}, feedback: data.feedback[id] || "" };
  },
  complete(id) {
    const data = this.load();
    data.completed[id] = true;
    this.save(data);
  },
  saveAssessment(id, scores, feedback) {
    const data = this.load();
    data.scores[id] = scores;
    data.feedback[id] = feedback;
    this.save(data);
  },
  setConfidence(level) {
    const data = this.load();
    data.confidence = level;
    this.save(data);
  }
};
