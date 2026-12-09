window.STUDY = {
  "id": "subagreement",
  "version": "pilot04_blowbyblow",
  "endpoint": "https://script.google.com/macros/s/AKfycby0CNvOxVTUYkx6X1Nub8um-EMBbKC-Q0NnQjBzRJ083U9xajyGCb6WGkHRMVQ6dMse/exec",
  "completionUrl": "https://app.prolific.com/submissions/complete?cc=C1PXGB0C",
  "timing": { "minReadMs": 2000, "msPerWord": 250, "typingMs": 1300, "assignTimeoutMs": 5000 },
  "conditions": [
    { "id": "A_step_mid", "label": "A: step by step, rated before Alex replies", "format": "steps", "note": "Thread stops at Taylor's slide request. Ratings asked before Alex responds." },
    { "id": "B_step_end", "label": "B: step by step, rated after Alex sends slides", "format": "steps", "note": "Same thread, continues until Alex sends the slides. Ratings asked at the end." },
    { "id": "C_retro", "label": "C: retrospective summary", "format": "summary", "note": "One past-tense summary card. Ratings asked after reading it." }
  ],
  "instructions": "In this survey, you will read a short scenario and answer some questions about it.",
  "intro": "Imagine that you work at a consulting firm. You are reading the messages between two colleagues, Taylor and Alex. The messages will appear one at a time. Please read each one as it appears.",
  "story": [
    { "t": "note", "text": "Taylor is planning a Future of Work panel for the firm." },
    { "t": "tay", "text": "Hi Alex! Would you be willing to give a 20-minute talk at the panel about your experiences in people and organization consulting?" },
    { "t": "note", "text": "When Taylor asks, Taylor does not mention anything about slides." },
    { "t": "alx", "text": "Sure, I'd be happy to give the talk." },
    { "t": "day", "text": "Later" },
    { "t": "tay", "text": "Hi Alex, for planning reasons I need your finished slides two weeks before the panel, since you've already agreed to give the talk." },
    { "t": "note", "text": "Taylor does not ask Alex about this first." },
    { "t": "alx", "text": "Here are the finished slides.", "file": "Alex_slides_final.pptx", "only": ["B_step_end"] },
    { "t": "note", "text": "Alex sends Taylor the finished slides two weeks before the panel. The panel takes place as planned.", "only": ["B_step_end"] }
  ],
  "summary": [
    "Imagine that you work at a consulting firm.",
    "Taylor planned a Future of Work panel for the firm. Taylor asked Alex, another colleague, to give a 20-minute talk at the panel about Alex's experiences in people and organization consulting. When Taylor asked, Taylor did not mention anything about slides. Alex agreed to give the talk.",
    "Later, for planning reasons, Taylor told Alex to send finished slides two weeks before the panel, since Alex had already agreed to give the talk. Taylor did not ask Alex about this first.",
    "Alex sent Taylor the finished slides two weeks before the panel. The panel took place as planned."
  ],
  "items": [
    { "id": "cover", "type": "likert", "block": "fixed", "text": "Alex's agreement to give the talk covers sending finished slides two weeks before the panel." },
    { "id": "overlap", "type": "overlap", "block": "fixed", "text": "Select the circle pair that best represents how much B (sending finished slides two weeks before the panel) is part of A (Alex's agreement to give the talk)." },
    { "id": "annoyed_right", "type": "likert", "block": "fixed", "text": "If Alex feels annoyed about the slide deadline, Alex is right to feel that way." },
    { "id": "separate_needed", "type": "likert", "block": "random", "text": "Sending finished slides two weeks before the panel requires Alex's separate agreement." },
    { "id": "taylor_wrong", "type": "likert", "block": "random", "text": "It is wrong for Taylor to require the slides without asking Alex first." },
    { "id": "entitled", "type": "likert", "block": "random", "text": "Taylor has the right to require finished slides two weeks before the panel." },
    { "id": "alex_responsible", "type": "likert", "block": "random", "text": "If Alex does not want to send the slides two weeks before the panel, it is up to Alex to refuse." },
    { "id": "taylor_responsible", "type": "likert", "block": "random", "text": "By treating Alex's agreement to give the talk as covering the slides, Taylor leaves Alex too little room to refuse." },
    { "id": "ease_refuse", "type": "likert", "block": "random", "text": "It is easy for Alex to say no to sending the slides two weeks before the panel." },
    { "id": "cost_refuse", "type": "likert", "block": "random", "text": "Saying no to the slide deadline would harm Alex's relationship with Taylor." },
    { "id": "silence_consent", "type": "likert", "block": "random", "text": "If Alex does not object to the slide deadline, that means Alex agrees to it." }
  ],
  "split": {
    "text": "Who is responsible for making sure Alex agrees to the slide deadline? Please distribute 100 points across the three options (the total must equal 100).",
    "options": [
      { "id": "rs_taylor", "label": "Taylor, by asking Alex separately about the slides" },
      { "id": "rs_alex", "label": "Alex, by refusing if Alex does not want to send them early" },
      { "id": "rs_neither", "label": "Neither (no one is responsible)" }
    ]
  },
  "checks": [
    { "id": "mc_ask", "type": "mc", "text": "In the situation you read, what did Taylor ask Alex to do in addition to giving the talk?", "options": ["Send finished slides two weeks before the panel", "Bring printed handouts to the panel", "Help organize the panel schedule", "Stay for a discussion after the panel"] },
    { "id": "mc_outcome", "type": "mc", "text": "When you answered the questions about the situation, what had Alex done about the slides?", "options": ["Alex had sent the slides two weeks before the panel", "Alex had refused to send the slides early", "The situation had not yet said what Alex would do"] },
    { "id": "mc_timing", "type": "likert", "text": "While answering the questions, how much were you thinking about what was happening at that moment, versus looking back on what had already happened?", "lo": "What was happening at that moment", "hi": "Looking back on what had already happened" }
  ],
  "open": [
    { "id": "comment", "text": "Was anything confusing, or did anything stand out to you about these situations? (optional)", "required": false },
    { "id": "purpose", "text": "What did you think was the purpose of the study?", "required": true }
  ],
  "consent": "<p><strong>Julia Langdon</strong><br>Organizational Behavior<br>ESMT Berlin<br>Schlossplatz. 1<br>Berlin, 10178<br>E-mail: julia.langdon@esmt.org<br>+49 30 212 31 1478</p><p>In this study, you will be asked to consider a set of scenarios and make judgments. There may be attention-checking questions within this study. Please make sure to read all instructions carefully before selecting and submitting a response. The total length of the study and the amount of compensation are stated in the study posting. Your decision to participate in this study is voluntary and you do not have to answer any questions you do not want to answer. Please note that you are free to withdraw from the study at any time. Refusal to take part in or withdrawing from this study will involve no penalty or loss of benefits you would receive otherwise. There are no risks involved in this study other than what you would encounter in daily life. Please note that our studies are purely for academic purposes. The results are available to the public in research journals, books and other academic publications. Your data will remain confidential and will be treated anonymously. We may also post an anonymized dataset from this study online. The dataset will include your individual responses, but will not be linked to your name, IP address, or your participant ID from this website. Participants who exhibit suspicious behaviour within their data file, including those participants attempting to take a survey more than once or surveys completed with the same IP address may be exempt from receipt of payment. Online surveys may close early if the data quota is reached. If you have any questions pertaining to this research or your rights as a subject you have the right to contact the principal investigator, Julia Langdon. Her contact information is at the top of this page. You will have an opportunity to receive complete explanation of the research and its purposes following completion of the study. If you agree to take part in this research study and the information outlined above, please select “I agree” below. You may print a copy of this form for your records.</p>",
  "debrief": "<p><strong>About this study.</strong> Thank you for taking part in our study. We are trying to better understand how people think about requests, especially what counts as part of the same request versus a different request. In day-to-day life, we sometimes agree to something and are later asked for something that goes beyond what we had in mind. We were interested in how people judge this kind of situation, and whether those judgments differ depending on whether people judge the situation as it unfolds or after it has happened. The scenario you read was fictional. Thank you so much for your time; without your responses we would not be able to run this kind of research. If you have any questions or queries, contact the principal investigator for this research: julia.langdon@esmt.org.</p>"
};
