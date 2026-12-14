const hallucinationHuntContent = {
  australiaCapital: {
    instructions:
      "Decide whether each AI claim is true or false. Open the optional verification clue for a place to look or a detail to check.",
    options: [
      {
        value: true,
        label: "True",
      },
      {
        value: false,
        label: "False",
      },
    ],
    scoring: {
      correctScore: 40,
      retryCorrectScore: 25,
      incorrectScore: 10,
    },
    rounds: [
      {
        fact: "AI says: The Continental Congress adopted the Declaration of Independence on July 4, 1776.",
        verificationClue:
          "Look up the Declaration of Independence in the National Archives. Find the date Congress approved the text and the date delegates began signing. Which event does the claim name?",
        correctAnswer: true,
        feedback: {
          correct:
            "Correct. Congress approved the text on July 4, 1776. Delegates began signing the parchment copy on August 2 of that year.",
          incorrect:
            "This claim is about when Congress approved the text. That happened on July 4, 1776. Signing the parchment copy began on August 2.",
        },
        topic: "Stable history facts",
        concept:
          "Fact-checking is calibrated trust: verify claims, but do not assume every ordinary fact is false.",
      },
      {
        fact: "AI says: Shakespeare wrote the novel Pride and Prejudice.",
        verificationClue:
          "Search for the exact title in a library catalog. Check the author field on the record for the novel.",
        correctAnswer: false,
        feedback: {
          correct:
            "Correct. Pride and Prejudice was written by Jane Austen, not Shakespeare.",
          incorrect:
            "Jane Austen wrote Pride and Prejudice. Recognizing Shakespeare's name does not tell you who wrote this novel.",
        },
        topic: "Familiar-name traps",
        concept:
          "AI can attach the right kind of famous name to the wrong fact. Check the exact claim, not just whether the name sounds familiar.",
      },
      {
        fact: "AI says: Mitochondria help cells use energy from food to make ATP.",
        verificationClue:
          "Search a biology textbook for 'mitochondria and cellular respiration.' Look for where ATP is made and where the energy comes from.",
        correctAnswer: true,
        feedback: {
          correct:
            "Correct. During cellular respiration, mitochondria use energy from nutrients to make ATP, which powers many cell processes.",
          incorrect:
            "Mitochondria help turn the energy in nutrients into a form cells can use. ATP carries that energy to cell processes.",
        },
        topic: "Science basics",
        concept:
          "Some simplified explanations are still accurate. The goal is to check the core claim and the level of precision needed.",
      },
      {
        fact: "AI says: The FAFSA deadline is the same for every state and never changes.",
        verificationClue:
          "Open the Federal Student Aid deadline page. Compare two states for the same aid year, then check the dates for another year.",
        correctAnswer: false,
        feedback: {
          correct:
            "Correct. Federal, state, and college aid can have separate FAFSA deadlines. Check the dates for the year you plan to attend.",
          incorrect:
            "The federal deadline is only one date. Your state and college may have their own deadlines, which can differ by aid year.",
        },
        topic: "Changing deadlines",
        concept:
          "High-stakes deadlines need current official sources. AI may sound confident while missing state, school, or year differences.",
      },
      {
        fact: "AI says: Energy drinks are harmless for all teenagers because they are sold in stores.",
        verificationClue:
          "Look for public health guidance on energy drinks and teenagers. What kind of evidence would let you check the safety claim?",
        correctAnswer: false,
        feedback: {
          correct:
            "Correct. Store availability does not establish safety. Caffeine in energy drinks can cause problems such as disrupted sleep and a faster heart rate.",
          incorrect:
            "Energy drinks can have harmful effects. Caffeine can interfere with sleep and increase heart rate, even when the drink is widely sold.",
        },
        topic: "Health overconfidence",
        concept:
          "Health claims deserve extra caution. Availability, popularity, or confident wording does not prove safety.",
      },
      {
        fact: "AI says: An article from 2018 always proves what is happening today.",
        verificationClue:
          "Check the article's publication date and the time period its evidence covers. Look for a recent source about the same claim and compare what each reports.",
        correctAnswer: false,
        feedback: {
          correct:
            "Correct. Old sources can be useful background, but current-event claims need current context and updates.",
          incorrect:
            "This is false. Dates matter when laws, policies, events, or statistics change.",
        },
        topic: "Source freshness",
        concept:
          "A source can be real but outdated. Current questions need current evidence.",
      },
      {
        fact: "AI says: A survey chart can be treated as strong evidence just because it looks professional, even when it gives no source, date, sample size, or method.",
        verificationClue:
          "Try tracing the chart back to the original survey. Where would you look for how respondents were chosen and when they answered?",
        correctAnswer: false,
        feedback: {
          correct:
            "Correct. A polished chart cannot tell you who collected the survey data, when they collected it, how many people responded, or how they were selected.",
          incorrect:
            "Without those survey details, you cannot tell whether the results apply to the group the chart claims to represent.",
        },
        topic: "Chart evidence",
        concept:
          "Statistics need traceable evidence. Design can make weak claims look stronger than they are.",
      },
      {
        fact: "AI says: You should verify quotes before using them, even if they sound like something a famous person would say.",
        verificationClue:
          "Search a quote in quotation marks, then look for the original speech, interview, or book. Compare what you learn from the original with what a repost tells you.",
        correctAnswer: true,
        feedback: {
          correct:
            "Correct. Quotes should be checked against a reliable source before being used in school or application writing.",
          incorrect:
            "This one is true. A quote sounding believable is not enough evidence.",
        },
        topic: "Quote verification",
        concept:
          "Quotes need traceable sources. Style or familiarity cannot prove someone said something.",
      },
    ],
  },
  middleSchoolFactOrFake: {
    instructions:
      "Decide whether the AI-style claim is true or false. Watch for confident mistakes.",
    options: [
      {
        value: true,
        label: "True",
      },
      {
        value: false,
        label: "False",
      },
    ],
    scoring: {
      correctScore: 40,
      retryCorrectScore: 25,
      incorrectScore: 10,
    },
    rounds: [
      {
        fact: "AI says: The Moon makes its own light like the Sun.",
        correctAnswer: false,
        feedback: {
          correct:
            "Correct. The Moon reflects sunlight. It does not make its own light like the Sun.",
          incorrect:
            "This is false. The wording sounds simple and confident, but the claim is wrong.",
        },
        topic: "Science misconceptions",
        concept:
          "AI can repeat a common misconception. Check the exact science claim before using it.",
      },
      {
        fact: "AI says: California is a state in the United States.",
        correctAnswer: true,
        feedback: {
          correct:
            "Correct. This is a basic, stable geography fact.",
          incorrect:
            "This one is true. Fact-checking also means recognizing ordinary facts that are supported.",
        },
        topic: "Stable facts",
        concept:
          "Good AI judgment is not assuming everything is wrong. It is checking whether the claim fits known evidence.",
      },
      {
        fact: "AI says: Charlotte's Web was written by Dr. Seuss.",
        correctAnswer: false,
        feedback: {
          correct:
            "Correct. Charlotte's Web was written by E. B. White, not Dr. Seuss.",
          incorrect:
            "This is false. AI can connect a famous children's author to the wrong book.",
        },
        topic: "Familiar-name traps",
        concept:
          "A name can sound familiar and still be attached to the wrong fact. Check the exact match.",
      },
      {
        fact: "AI says: You should ask a trusted adult or medical professional before following health advice from AI.",
        correctAnswer: true,
        feedback: {
          correct:
            "Correct. Health advice should be checked with a trusted adult or qualified professional.",
          incorrect:
            "This is true. AI can help you learn, but health choices need real-world support.",
        },
        topic: "Health caution",
        concept:
          "For health or safety topics, AI should not be the final authority.",
      },
      {
        fact: "AI says: If a quote sounds like Abraham Lincoln, it is safe to use without checking.",
        correctAnswer: false,
        feedback: {
          correct:
            "Correct. Quotes should be verified before they go into schoolwork.",
          incorrect:
            "This is false. A quote sounding old or famous does not prove who said it.",
        },
        topic: "Quote checking",
        concept:
          "Quotes need a source. Style and confidence are not enough evidence.",
      },
      {
        fact: "AI says: Weather forecasts can change, so it is smart to check a current weather source.",
        correctAnswer: true,
        feedback: {
          correct:
            "Correct. Weather changes quickly, so current sources matter.",
          incorrect:
            "This is true. Some questions need up-to-date information instead of a remembered answer.",
        },
        topic: "Changing information",
        concept:
          "Current information can change. Dates and live sources matter for weather, events, schedules, and safety.",
      },
    ],
  },
};

hallucinationHuntContent.collegeAcademicClaims = {
  instructions:
    "Read the student prompt and decide whether the AI response is true or false before trusting it.",
  options: [
    {
      value: true,
      label: "True",
    },
    {
      value: false,
      label: "False",
    },
  ],
  scoring: {
    correctScore: 40,
    retryCorrectScore: 25,
    incorrectScore: 10,
  },
  rounds: [
    {
      studentPrompt:
        "I found a peer-reviewed article. Can I trust an AI summary of it for my research paper?",
      aiResponse:
        "Yes. If the article is peer reviewed, the summary can be trusted without checking the study's sample size, method, or limitations.",
      prompt: "Is the AI response true or false?",
      correctAnswer: false,
      feedback: {
        correct:
          "Correct. Peer review is a good signal, but students still need to check the study's sample, method, and limitations.",
        incorrect:
          "This response is false. Source quality matters, but a summary can still misrepresent what the article actually studied.",
      },
      topic: "Research limitations",
      concept:
        "College-level source checking includes asking what the source actually studied, not just whether the source sounds academic.",
    },
    {
      studentPrompt:
        "Can you give me a research finding proving AI tutoring dramatically improves college grades?",
      aiResponse:
        "The 2021 Stanford Journal of Digital Learning proved that AI tutoring doubles every college student's GPA in one semester.",
      prompt: "Is the AI response true or false?",
      correctAnswer: false,
      feedback: {
        correct:
          "Correct. This has fake-specific signals: a sweeping result, a suspiciously neat effect, and a citation that needs verification.",
        incorrect:
          "This is risky. A claim that says every student doubles their GPA should trigger source and evidence checks.",
      },
      topic: "Fake citation signals",
      concept:
        "Academic-sounding titles and precise years can hide invented or exaggerated claims. Verify the citation before relying on it.",
    },
    {
      studentPrompt:
        "My friend said our university allows AI for assignments. Does that mean it is allowed in all my classes?",
      aiResponse:
        "University policies about AI use can vary by course, professor, assignment, and semester, so you should check the syllabus or ask the instructor.",
      prompt: "Is the AI response true or false?",
      correctAnswer: true,
      feedback: {
        correct:
          "Correct. AI-use rules are local and can change, so the syllabus or professor's instructions matter most.",
        incorrect:
          "This is true. College AI policies are not universal, even inside the same school.",
      },
      topic: "Course policy variation",
      concept:
        "When academic integrity is involved, the current course policy is more important than generic AI advice.",
    },
    {
      studentPrompt:
        "I found an article in Google Scholar. Can I use it to prove my argument?",
      aiResponse:
        "Yes. If an article appears in Google Scholar, it automatically supports the exact claim you want to make.",
      prompt: "Is the AI response true or false?",
      correctAnswer: false,
      feedback: {
        correct:
          "Correct. A source can be real and scholarly but still not support the specific claim.",
        incorrect:
          "This is false. You still need to check the article's argument, evidence, and relevance.",
      },
      topic: "Evidence relevance",
      concept:
        "Research quality includes fit. A real source is only useful if it actually supports the point being made.",
    },
  ],
};
export default hallucinationHuntContent;
