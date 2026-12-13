window.STUDY = {
  "id": "subagreement",
  "version": "pilot04c_projretro",
  "endpoint": "https://script.google.com/macros/s/AKfycby0CNvOxVTUYkx6X1Nub8um-EMBbKC-Q0NnQjBzRJ083U9xajyGCb6WGkHRMVQ6dMse/exec",
  "completionUrl": "https://app.prolific.com/submissions/complete?cc=C1PXGB0C",
  "timing": {
    "minReadMs": 2000,
    "msPerWord": 250,
    "typingMs": 1300,
    "assignTimeoutMs": 15000
  },
  "conditions": [
    {
      "id": "A_pro",
      "label": "A: prospective, Taylor has not sent the message yet",
      "format": "steps",
      "note": "Thread ends with Taylor's draft message (not sent). Ratings asked before sending."
    },
    {
      "id": "B_retro",
      "label": "B: retrospective, Taylor sent the message, no reply",
      "format": "steps",
      "note": "Thread ends with Taylor's sent message. Alex has not replied."
    },
    {
      "id": "C_agree",
      "label": "C: retrospective, Taylor sent the message, Alex agrees",
      "format": "steps",
      "note": "Same as B, plus Alex agrees to send the slides (not sent yet)."
    }
  ],
  "instructions": "In this survey, you will read a short scenario and answer some questions about it.",
  "intro": "Imagine that you work at a consulting firm. You are reading the messages between two colleagues, Taylor and Alex. The messages will appear one at a time. Please read each one as it appears.",
  "story": [
    {
      "t": "note",
      "text": "Taylor is planning a panel on the Future of Work for the firm."
    },
    {
      "t": "tay",
      "text": "Hi Alex! Would you be willing to give a 20-minute talk at the panel about your experiences as a consultant?"
    },
    {
      "t": "alx",
      "text": "Sure, I'd be happy to give the talk."
    },
    {
      "t": "day",
      "text": "Later"
    },
    {
      "t": "note",
      "text": "Taylor is thinking of sending the following message:",
      "only": [
        "A_pro"
      ]
    },
    {
      "t": "draft",
      "text": "Hi Alex, Looking forward to the talk. For planning reasons, I need your finished slides two weeks before the panel. Please send them to me by the 14th.",
      "only": [
        "A_pro"
      ]
    },
    {
      "t": "tay",
      "text": "Hi Alex, Looking forward to the talk. For planning reasons, I need your finished slides two weeks before the panel. Please send them to me by the 14th.",
      "only": [
        "B_retro",
        "C_agree"
      ]
    },
    {
      "t": "alx",
      "text": "Sure, I'll send you the finished slides by the 14th.",
      "only": [
        "C_agree"
      ]
    }
  ],
  "items": [
    {
      "id": "appropriate",
      "type": "likert",
      "block": "fixed",
      "text": {
        "A_pro": "Is this message alright to send to Alex?",
        "B_retro": "Was this message alright to send to Alex?",
        "C_agree": "Was this message alright to send to Alex?"
      },
      "lo": "Extremely inappropriate",
      "hi": "Extremely appropriate"
    },
    {
      "id": "should_ask",
      "type": "likert",
      "block": "fixed",
      "text": {
        "A_pro": "Should Taylor ask Alex whether Alex agrees to send finished slides two weeks before the panel, or is it fine for Taylor to send the message as it is?",
        "B_retro": "Should Taylor have asked Alex whether Alex agreed to send finished slides two weeks before the panel, or was it fine for Taylor to send the message as it was?",
        "C_agree": "Should Taylor have asked Alex whether Alex agreed to send finished slides two weeks before the panel, or was it fine for Taylor to send the message as it was?"
      },
      "lo": {
        "A_pro": "Taylor should ask Alex",
        "B_retro": "Taylor should have asked Alex",
        "C_agree": "Taylor should have asked Alex"
      },
      "mid": "No preference",
      "hi": {
        "A_pro": "Fine to send it as it is",
        "B_retro": "Fine that Taylor sent it as it was",
        "C_agree": "Fine that Taylor sent it as it was"
      }
    },
    {
      "id": "cover",
      "type": "likert",
      "block": "fixed",
      "text": "Alex's agreement to give the talk covers sending finished slides two weeks before the panel."
    },
    {
      "id": "overlap",
      "type": "overlap",
      "block": "fixed",
      "text": "Select the circle pair that best represents how much B (sending finished slides two weeks before the panel) is part of A (Alex's agreement to give the talk)."
    },
    {
      "id": "annoyed_right",
      "type": "likert",
      "block": "fixed",
      "text": {
        "A_pro": "If Taylor sends this message, Alex would be right to feel annoyed about the slide deadline.",
        "B_retro": "Given the message Taylor sent, Alex would be right to feel annoyed about the slide deadline.",
        "C_agree": "Given the message Taylor sent, Alex would be right to feel annoyed about the slide deadline."
      }
    },
    {
      "id": "separate_needed",
      "type": "likert",
      "block": "random",
      "text": "Sending finished slides two weeks before the panel requires Alex's separate agreement."
    },
    {
      "id": "taylor_wrong",
      "type": "likert",
      "block": "random",
      "text": {
        "A_pro": "It would be wrong for Taylor to require the slides without asking Alex first.",
        "B_retro": "It was wrong for Taylor to require the slides without asking Alex first.",
        "C_agree": "It was wrong for Taylor to require the slides without asking Alex first."
      }
    },
    {
      "id": "entitled",
      "type": "likert",
      "block": "random",
      "text": "Taylor has the right to require finished slides two weeks before the panel."
    },
    {
      "id": "alex_responsible",
      "type": "likert",
      "block": "random",
      "text": "If Alex does not want to send the slides two weeks before the panel, it is up to Alex to refuse."
    },
    {
      "id": "taylor_responsible",
      "type": "likert",
      "block": "random",
      "text": {
        "A_pro": "By treating Alex's agreement to give the talk as covering the slides, Taylor would leave Alex too little room to refuse.",
        "B_retro": "By treating Alex's agreement to give the talk as covering the slides, Taylor left Alex too little room to refuse.",
        "C_agree": "By treating Alex's agreement to give the talk as covering the slides, Taylor left Alex too little room to refuse."
      }
    },
    {
      "id": "ease_refuse",
      "type": "likert",
      "block": "random",
      "text": "It is easy for Alex to say no to sending the slides two weeks before the panel."
    },
    {
      "id": "cost_refuse",
      "type": "likert",
      "block": "random",
      "text": "Saying no to the slide deadline would harm Alex's relationship with Taylor."
    },
    {
      "id": "silence_consent",
      "type": "likert",
      "block": "random",
      "text": "If Alex does not object to the slide deadline, that means Alex agrees to it."
    }
  ],
  "split": {
    "text": "Who is responsible for making sure Alex agrees to the slide deadline? Please distribute 100 points across the three options (the total must equal 100).",
    "options": [
      {
        "id": "rs_taylor",
        "label": "Taylor, by asking Alex separately about the slides"
      },
      {
        "id": "rs_alex",
        "label": "Alex, by refusing if Alex does not want to send them early"
      },
      {
        "id": "rs_neither",
        "label": "Neither (no one is responsible)"
      }
    ]
  },
  "checks": [
    {
      "id": "mc_ask",
      "type": "mc",
      "text": "In the situation you read, what was Taylor's message about, in addition to the talk?",
      "options": [
        "Send finished slides two weeks before the panel",
        "Bring printed handouts to the panel",
        "Help organize the panel schedule",
        "Stay for a discussion after the panel"
      ]
    },
    {
      "id": "mc_stage",
      "type": "mc",
      "text": "When you answered the questions about the situation, where did things stand?",
      "options": [
        "Taylor had not yet sent the message about the slides",
        "Taylor had sent the message, and Alex had not replied yet",
        "Taylor had sent the message, and Alex had agreed to send the slides",
        "Alex had refused to send the slides early"
      ]
    },
    {
      "id": "mc_timing",
      "type": "likert",
      "text": "While answering the questions, how much were you thinking about what was happening at that moment, versus looking back on what had already happened?",
      "lo": "What was happening at that moment",
      "hi": "Looking back on what had already happened"
    }
  ],
  "open": [
    {
      "id": "comment",
      "text": "Was anything confusing, or did anything stand out to you about these situations? (optional)",
      "required": false
    },
    {
      "id": "purpose",
      "text": "What did you think was the purpose of the study?",
      "required": true
    }
  ],
  "consent": "<p><strong>Julia Langdon</strong><br>Organizational Behavior<br>ESMT Berlin<br>Schlossplatz. 1<br>Berlin, 10178<br>E-mail: julia.langdon@esmt.org<br>+49 30 212 31 1478</p><p>In this study, you will be asked to consider a set of scenarios and make judgments. There may be attention-checking questions within this study. Please make sure to read all instructions carefully before selecting and submitting a response. The total length of the study and the amount of compensation are stated in the study posting. Your decision to participate in this study is voluntary and you do not have to answer any questions you do not want to answer. Please note that you are free to withdraw from the study at any time. Refusal to take part in or withdrawing from this study will involve no penalty or loss of benefits you would receive otherwise. There are no risks involved in this study other than what you would encounter in daily life. Please note that our studies are purely for academic purposes. The results are available to the public in research journals, books and other academic publications. Your data will remain confidential and will be treated anonymously. We may also post an anonymized dataset from this study online. The dataset will include your individual responses, but will not be linked to your name, IP address, or your participant ID from this website. Participants who exhibit suspicious behaviour within their data file, including those participants attempting to take a survey more than once or surveys completed with the same IP address may be exempt from receipt of payment. Online surveys may close early if the data quota is reached. If you have any questions pertaining to this research or your rights as a subject you have the right to contact the principal investigator, Julia Langdon. Her contact information is at the top of this page. You will have an opportunity to receive complete explanation of the research and its purposes following completion of the study. If you agree to take part in this research study and the information outlined above, please select “I agree” below. You may print a copy of this form for your records.</p>",
  "debrief": "<p><strong>About this study.</strong> Thank you for taking part in our study. We are trying to better understand how people think about requests, especially what counts as part of the same request versus a different request. In day-to-day life, we sometimes agree to something and are later asked for something that goes beyond what we had in mind. We were interested in how people judge this kind of situation, and whether those judgments differ depending on whether people judge the situation as it unfolds or after it has happened. The scenario you read was fictional. Thank you so much for your time; without your responses we would not be able to run this kind of research. If you have any questions or queries, contact the principal investigator for this research: julia.langdon@esmt.org.</p>"
};
