const promptBuilderContent = {
  promptFoundations: {
    instructions:
      "Build a complete prompt by choosing the strongest block from each section.",
    submitLabel: "Score Prompt",
    rounds: [
      {
        goal: "Create a prompt that explains dogs for young learners.",
        concept:
          "A strong basic prompt names the helper role, topic, audience, amount, style, and output shape.",
        categories: [
          {
            id: "role",
            label: "Role",
            options: [
              {
                id: "kid-friendly-teacher",
                label: "Kid-friendly teacher",
                text: "Act as a friendly teacher for kids.",
                points: 15,
                feedback:
                  "This role sets the right audience and tone from the start.",
              },
              {
                id: "expert-only",
                label: "Expert only",
                text: "Act as a technical animal expert.",
                points: 5,
                feedback:
                  "This role may be accurate, but it could become too advanced for kids.",
              },
            ],
          },
          {
            id: "task",
            label: "Task",
            options: [
              {
                id: "tell-dogs",
                label: "Tell me",
                text: "Tell me about dogs.",
                points: 6,
                feedback:
                  "This is related, but it is too broad to guide a strong answer.",
              },
              {
                id: "explain-dogs",
                label: "Explain dogs",
                text: "Explain 5 simple facts about dogs.",
                points: 20,
                feedback:
                  "The task is specific and gives the AI a clear amount to produce.",
              },
            ],
          },
          {
            id: "context",
            label: "Context",
            options: [
              {
                id: "no-context",
                label: "No context",
                text: "Make it good.",
                points: 3,
                feedback:
                  "This does not explain what good means for the user.",
              },
              {
                id: "young-learner",
                label: "Young learner",
                text: "The reader is new to the topic and needs easy vocabulary.",
                points: 15,
                feedback:
                  "Audience context helps the AI choose an appropriate level.",
              },
            ],
          },
          {
            id: "constraints",
            label: "Constraints",
            options: [
              {
                id: "simple-friendly",
                label: "Simple and friendly",
                text: "Use simple language and a friendly tone.",
                points: 15,
                feedback:
                  "These constraints make the answer easier for the learner to use.",
              },
              {
                id: "long",
                label: "Long",
                text: "Make it very long.",
                points: 4,
                feedback:
                  "Length alone does not make a prompt more useful.",
              },
            ],
          },
          {
            id: "format",
            label: "Format",
            options: [
              {
                id: "wall",
                label: "Wall of text",
                text: "Write one big paragraph.",
                points: 5,
                feedback:
                  "One big paragraph is harder for a beginner to use.",
              },
              {
                id: "bullets",
                label: "Bullets",
                text: "Use a short bullet list.",
                points: 20,
                feedback:
                  "A bullet list makes the answer easy to scan.",
              },
            ],
          },
          {
            id: "example",
            label: "Example",
            options: [
              {
                id: "fact-example",
                label: "Fact example",
                text: "Example style: Dogs use their noses to learn about the world.",
                points: 15,
                feedback:
                  "The example shows the simple style you want.",
              },
              {
                id: "none",
                label: "No example",
                text: "No example needed.",
                points: 5,
                feedback:
                  "Examples are optional, but they help shape the output.",
              },
            ],
          },
        ],
      },
      {
        goal: "Create a prompt that helps someone study ecosystems.",
        concept:
          "Study prompts work best when they ask for active practice, answer support, and a clear subject.",
        categories: [
          {
            id: "role",
            label: "Role",
            options: [
              {
                id: "announcer",
                label: "Announcer",
                text: "Act as a sports announcer.",
                points: 3,
                feedback:
                  "This role adds energy, but not much learning support.",
              },
              {
                id: "study-coach",
                label: "Study coach",
                text: "Act as a patient study coach.",
                points: 15,
                feedback:
                  "A study coach role fits the learning goal.",
              },
            ],
          },
          {
            id: "task",
            label: "Task",
            options: [
              {
                id: "help",
                label: "Help me",
                text: "Help me study.",
                points: 4,
                feedback:
                  "This is too vague to produce a focused study activity.",
              },
              {
                id: "quiz",
                label: "Create quiz",
                text: "Create a 10-question science quiz about ecosystems.",
                points: 20,
                feedback:
                  "This asks for active recall instead of passive reading.",
              },
            ],
          },
          {
            id: "context",
            label: "Context",
            options: [
              {
                id: "test-tomorrow",
                label: "Test tomorrow",
                text: "I have a quiz tomorrow and need to check what I remember.",
                points: 15,
                feedback:
                  "This context helps the AI make the quiz practical.",
              },
              {
                id: "school",
                label: "School",
                text: "It is for school.",
                points: 6,
                feedback:
                  "This is true, but it does not say what kind of help is needed.",
              },
            ],
          },
          {
            id: "constraints",
            label: "Constraints",
            options: [
              {
                id: "no-answers",
                label: "No answers",
                text: "Do not include answers.",
                points: 5,
                feedback:
                  "No-answer quizzes are harder to learn from alone.",
              },
              {
                id: "answers",
                label: "Include answers",
                text: "Include an answer key and one-sentence explanations.",
                points: 15,
                feedback:
                  "Answers and explanations turn the quiz into feedback.",
              },
            ],
          },
          {
            id: "format",
            label: "Format",
            options: [
              {
                id: "numbered",
                label: "Numbered list",
                text: "Format the quiz as a numbered list.",
                points: 20,
                feedback:
                  "Numbered questions make the activity easy to follow.",
              },
              {
                id: "story",
                label: "Story",
                text: "Write it as a story.",
                points: 5,
                feedback:
                  "A story is less useful for a quiz task.",
              },
            ],
          },
          {
            id: "example",
            label: "Example",
            options: [
              {
                id: "none",
                label: "No example",
                text: "No example needed.",
                points: 5,
                feedback:
                  "The prompt can still work, but examples improve consistency.",
              },
              {
                id: "question-example",
                label: "Question example",
                text: "Example question: What role do decomposers play in an ecosystem?",
                points: 15,
                feedback:
                  "The example shows the type of question to create.",
              },
            ],
          },
        ],
      },
      {
        goal: "Create a prompt that helps plan a homework morning.",
        concept:
          "Planning prompts improve when they include time, real tasks, breaks, and a usable schedule format.",
        categories: [
          {
            id: "role",
            label: "Role",
            options: [
              {
                id: "poet",
                label: "Poet",
                text: "Act as a poet.",
                points: 3,
                feedback:
                  "A poetic role does not help much with a practical plan.",
              },
              {
                id: "planning-coach",
                label: "Planning coach",
                text: "Act as a practical planning coach.",
                points: 15,
                feedback:
                  "The role matches the scheduling task.",
              },
            ],
          },
          {
            id: "task",
            label: "Task",
            options: [
              {
                id: "schedule",
                label: "Make schedule",
                text: "Create a morning homework schedule.",
                points: 20,
                feedback:
                  "This clearly asks for a schedule instead of general advice.",
              },
              {
                id: "plan-day",
                label: "Plan day",
                text: "Plan my day.",
                points: 6,
                feedback:
                  "This is broad and does not name the main task.",
              },
            ],
          },
          {
            id: "context",
            label: "Context",
            options: [
              {
                id: "sometime",
                label: "Sometime",
                text: "I have some time.",
                points: 4,
                feedback:
                  "This does not give enough detail to build a schedule.",
              },
              {
                id: "two-hours",
                label: "Two hours",
                text: "I have two hours before lunch and need to finish math and reading.",
                points: 15,
                feedback:
                  "Time and task context makes the schedule realistic.",
              },
            ],
          },
          {
            id: "constraints",
            label: "Constraints",
            options: [
              {
                id: "breaks",
                label: "Breaks",
                text: "Include short breaks and put the hardest task first.",
                points: 15,
                feedback:
                  "Breaks and priority rules make the plan more useful.",
              },
              {
                id: "no-breaks",
                label: "No breaks",
                text: "No breaks allowed.",
                points: 5,
                feedback:
                  "No-break plans are usually harder to follow.",
              },
            ],
          },
          {
            id: "format",
            label: "Format",
            options: [
              {
                id: "table",
                label: "Table",
                text: "Use a table with time, task, and goal.",
                points: 20,
                feedback:
                  "Tables are clear for schedules.",
              },
              {
                id: "paragraph",
                label: "Paragraph",
                text: "Write one paragraph.",
                points: 5,
                feedback:
                  "A paragraph makes a schedule harder to follow.",
              },
            ],
          },
          {
            id: "example",
            label: "Example",
            options: [
              {
                id: "row",
                label: "Row example",
                text: "Example row: 9:00-9:25, math, finish 5 practice problems.",
                points: 15,
                feedback:
                  "The example shows the level of detail expected.",
              },
              {
                id: "none",
                label: "No example",
                text: "No example needed.",
                points: 5,
                feedback:
                  "Examples reduce ambiguity in structured outputs.",
              },
            ],
          },
        ],
      },
    ],
    starThresholds: [
      {
        minPercent: 85,
        stars: 3,
      },
      {
        minPercent: 50,
        stars: 2,
      },
      {
        minPercent: 1,
        stars: 1,
      },
    ],
  },
  blockBuilder: {
    instructions:
      "Build a strong prompt by choosing one block from each section.",
    submitLabel: "Score Prompt",
    rounds: [
      {
        goal: "Create a prompt that helps a student learn photosynthesis.",
        concept:
          "Strong learning prompts define the teacher role, target learner, task, constraints, and output format.",
        categories: [
          {
            id: "role",
            label: "Role",
            options: [
              {
                id: "comedian",
                label: "Comedian",
                text: "Act as a stand-up comedian.",
                points: 5,
                feedback:
                  "A fun role can help, but it does not directly support the learning goal.",
              },
              {
                id: "science-tutor",
                label: "Science tutor",
                text: "Act as a patient middle-school science tutor.",
                points: 15,
                feedback:
                  "A clear role helps the AI choose the right tone and depth.",
              },
            ],
          },
          {
            id: "task",
            label: "Task",
            options: [
              {
                id: "explain-quiz",
                label: "Explain and quiz",
                text: "Explain photosynthesis, then ask 3 quick check questions.",
                points: 20,
                feedback:
                  "This combines explanation with retrieval practice.",
              },
              {
                id: "facts",
                label: "List facts",
                text: "List facts about plants.",
                points: 8,
                feedback:
                  "This is related, but it is less focused than asking for an explanation and questions.",
              },
            ],
          },
          {
            id: "context",
            label: "Context",
            options: [
              {
                id: "grade-level",
                label: "Grade level",
                text: "The learner is in 7th grade and gets confused by chemistry words.",
                points: 15,
                feedback:
                  "Learner context helps the AI avoid explanations that are too advanced.",
              },
              {
                id: "no-context",
                label: "No context",
                text: "Make it good.",
                points: 3,
                feedback:
                  "Vague context gives the AI little guidance.",
              },
            ],
          },
          {
            id: "constraints",
            label: "Constraints",
            options: [
              {
                id: "very-long",
                label: "Very long",
                text: "Make the answer as long as possible.",
                points: 4,
                feedback:
                  "Length is not the same as usefulness.",
              },
              {
                id: "simple-analogy",
                label: "Simple analogy",
                text: "Use simple language and one everyday analogy.",
                points: 15,
                feedback:
                  "Constraints shape the answer without overloading it.",
              },
            ],
          },
          {
            id: "format",
            label: "Format",
            options: [
              {
                id: "sections",
                label: "Sections",
                text: "Use short sections with headings and a final mini-quiz.",
                points: 20,
                feedback:
                  "A format request makes the output easier to scan and use.",
              },
              {
                id: "paragraph",
                label: "Paragraph",
                text: "Write one big paragraph.",
                points: 6,
                feedback:
                  "A single paragraph can work, but it is harder for a learner to use.",
              },
            ],
          },
          {
            id: "example",
            label: "Example",
            options: [
              {
                id: "sample-question",
                label: "Sample question",
                text: "Example check question: What gas do plants take in?",
                points: 15,
                feedback:
                  "Examples show the AI the exact kind of output you want.",
              },
              {
                id: "no-example",
                label: "No example",
                text: "No example needed.",
                points: 5,
                feedback:
                  "Skipping examples is okay, but examples often improve consistency.",
              },
            ],
          },
        ],
      },
      {
        goal: "Create a prompt that helps plan a weekend study schedule.",
        concept:
          "Planning prompts improve when they include a role, real constraints, priorities, and a usable output format.",
        categories: [
          {
            id: "role",
            label: "Role",
            options: [
              {
                id: "study-coach",
                label: "Study coach",
                text: "Act as a practical study coach.",
                points: 15,
                feedback:
                  "The study coach role fits the planning task.",
              },
              {
                id: "movie-critic",
                label: "Movie critic",
                text: "Act as a movie critic.",
                points: 2,
                feedback:
                  "This role does not match the task.",
              },
            ],
          },
          {
            id: "task",
            label: "Task",
            options: [
              {
                id: "schedule",
                label: "Build schedule",
                text: "Build a weekend study schedule for math, science, and reading.",
                points: 20,
                feedback:
                  "The task names the outcome and subjects.",
              },
              {
                id: "motivate",
                label: "Motivate me",
                text: "Motivate me to study.",
                points: 6,
                feedback:
                  "Motivation can help, but it does not produce a plan.",
              },
            ],
          },
          {
            id: "context",
            label: "Context",
            options: [
              {
                id: "someday",
                label: "Sometime",
                text: "I can study sometime.",
                points: 4,
                feedback:
                  "Loose timing makes the schedule harder to build.",
              },
              {
                id: "time",
                label: "Available time",
                text: "I have 3 hours Saturday and 2 hours Sunday.",
                points: 15,
                feedback:
                  "Time limits make the plan realistic.",
              },
            ],
          },
          {
            id: "constraints",
            label: "Constraints",
            options: [
              {
                id: "no-breaks",
                label: "No breaks",
                text: "Do not include breaks.",
                points: 5,
                feedback:
                  "No-break plans are usually less realistic.",
              },
              {
                id: "breaks",
                label: "Breaks",
                text: "Include 10-minute breaks and put hardest work first.",
                points: 15,
                feedback:
                  "Constraints help the AI make a plan that respects energy and focus.",
              },
            ],
          },
          {
            id: "format",
            label: "Format",
            options: [
              {
                id: "table",
                label: "Table",
                text: "Format it as a table with time, subject, task, and goal.",
                points: 20,
                feedback:
                  "Tables are excellent for schedules because they make the plan actionable.",
              },
              {
                id: "story",
                label: "Story",
                text: "Write it like a story.",
                points: 5,
                feedback:
                  "A story is more entertaining than useful for scheduling.",
              },
            ],
          },
          {
            id: "example",
            label: "Example",
            options: [
              {
                id: "no-example",
                label: "No example",
                text: "No example needed.",
                points: 5,
                feedback:
                  "Examples are optional, but they reduce ambiguity.",
              },
              {
                id: "row-example",
                label: "Row example",
                text: "Example row: 9:00 - 9:30, Math, review fractions, finish 10 problems.",
                points: 15,
                feedback:
                  "A sample row tells the AI exactly how detailed each plan item should be.",
              },
            ],
          },
        ],
      },
      {
        goal: "Create a prompt that helps write a respectful feedback message to a teammate.",
        concept:
          "Feedback prompts are strongest when they define the relationship, goal, tone, boundaries, and example wording.",
        categories: [
          {
            id: "role",
            label: "Role",
            options: [
              {
                id: "communication-coach",
                label: "Communication coach",
                text: "Act as a supportive communication coach.",
                points: 15,
                feedback:
                  "This role fits because the task is about tone, clarity, and relationships.",
              },
              {
                id: "strict-judge",
                label: "Strict judge",
                text: "Act as a strict judge.",
                points: 4,
                feedback:
                  "This role may make the message harsher than the situation needs.",
              },
            ],
          },
          {
            id: "task",
            label: "Task",
            options: [
              {
                id: "complain",
                label: "Complain",
                text: "Write a complaint about my teammate.",
                points: 5,
                feedback:
                  "This may vent frustration, but it does not guide a useful response.",
              },
              {
                id: "draft-feedback",
                label: "Draft feedback",
                text: "Draft a short message giving feedback about missed group project deadlines.",
                points: 20,
                feedback:
                  "The task is specific about the message type and the problem.",
              },
            ],
          },
          {
            id: "context",
            label: "Context",
            options: [
              {
                id: "someone",
                label: "Someone",
                text: "Someone did something annoying.",
                points: 3,
                feedback:
                  "This is too vague to produce specific, helpful feedback.",
              },
              {
                id: "school-project",
                label: "School project",
                text: "We are classmates working on a school project due Friday.",
                points: 15,
                feedback:
                  "Context helps the AI keep the message age-appropriate and practical.",
              },
            ],
          },
          {
            id: "constraints",
            label: "Constraints",
            options: [
              {
                id: "angry",
                label: "Angry",
                text: "Make it sound angry so they know I am serious.",
                points: 4,
                feedback:
                  "Anger may escalate the situation and weaken the message.",
              },
              {
                id: "respectful-specific",
                label: "Respectful and specific",
                text: "Keep it respectful, specific, and focused on what needs to happen next.",
                points: 15,
                feedback:
                  "These constraints reduce blame and focus the message on action.",
              },
            ],
          },
          {
            id: "format",
            label: "Format",
            options: [
              {
                id: "message-options",
                label: "Message options",
                text: "Give me 2 message options: direct and softer.",
                points: 20,
                feedback:
                  "Multiple options help the user choose a tone that fits the situation.",
              },
              {
                id: "essay",
                label: "Essay",
                text: "Write a long essay about teamwork.",
                points: 6,
                feedback:
                  "An essay does not match the practical message-writing task.",
              },
            ],
          },
          {
            id: "example",
            label: "Example",
            options: [
              {
                id: "no-example",
                label: "No example",
                text: "No example needed.",
                points: 5,
                feedback:
                  "The AI can still answer, but an example would anchor the tone.",
              },
              {
                id: "sentence-starter",
                label: "Sentence starter",
                text: "Example tone: I noticed we missed the last deadline, and I want us to get back on track.",
                points: 15,
                feedback:
                  "A sentence starter models the respectful tone you want.",
              },
            ],
          },
        ],
      },
    ],
    starThresholds: [
      {
        minPercent: 85,
        stars: 3,
      },
      {
        minPercent: 50,
        stars: 2,
      },
      {
        minPercent: 1,
        stars: 1,
      },
    ],
  },
};

promptBuilderContent.blockBuilder = {
  ...promptBuilderContent.blockBuilder,
  instructions:
    "Build strong prompts by choosing the best block from each section.",
  rounds: [
    promptBuilderContent.promptFoundations.rounds[0],
    promptBuilderContent.blockBuilder.rounds[0],
    promptBuilderContent.promptFoundations.rounds[1],
    promptBuilderContent.blockBuilder.rounds[1],
    promptBuilderContent.promptFoundations.rounds[2],
    promptBuilderContent.blockBuilder.rounds[2],
    {
      goal: "Create a prompt that compares two choices fairly before making a recommendation.",
      concept:
        "Comparison prompts are stronger when they name the decision, criteria, constraints, output format, and ask for tradeoffs instead of one quick answer.",
      categories: [
        {
          id: "role",
          label: "Role",
          options: [
            {
              id: "salesperson",
              label: "Salesperson",
              text: "Act as a salesperson trying to convince me.",
              points: 4,
              feedback:
                "A salesperson role can help you write a pitch or see how someone might sell an option. Here, asking AI to convince you can lead it to emphasize benefits and downplay drawbacks before comparing both choices.",
            },
            {
              id: "decision-coach",
              label: "Decision coach",
              text: "Act as a practical decision coach.",
              points: 15,
              feedback:
                "A decision coach fits this goal because it frames the task as weighing both choices. Ask AI to compare them using the same criteria, explain the tradeoffs, and recommend the one that best fits your needs.",
            },
          ],
        },
        {
          id: "task",
          label: "Task",
          options: [
            {
              id: "compare-recommend",
              label: "Compare and recommend",
              text: "Compare these two options and recommend which fits my needs better.",
              points: 20,
              feedback:
                "This asks for both comparison and a final recommendation tied to the user's needs.",
            },
            {
              id: "pick-one",
              label: "Pick one",
              text: "Pick the best option.",
              points: 6,
              feedback:
                "This is too thin because it does not ask the AI to explain tradeoffs or fit.",
            },
          ],
        },
        {
          id: "context",
          label: "Context",
          options: [
            {
              id: "no-details",
              label: "No details",
              text: "I just want the better one.",
              points: 3,
              feedback:
                "Without criteria, the AI may recommend based on generic assumptions.",
            },
            {
              id: "needs-budget",
              label: "Needs and budget",
              text: "I care most about cost, reliability, ease of use, and whether it will still be useful next year.",
              points: 15,
              feedback:
                "Clear criteria help the AI compare based on what matters instead of guessing.",
            },
          ],
        },
        {
          id: "constraints",
          label: "Constraints",
          options: [
            {
              id: "avoid-hype",
              label: "Avoid hype",
              text: "Do not rely on marketing language; explain any uncertainty or missing information.",
              points: 15,
              feedback:
                "This tells the AI to slow down and avoid overconfident recommendations.",
            },
            {
              id: "fast-answer",
              label: "Fast answer",
              text: "Keep it very short and do not ask questions.",
              points: 4,
              feedback:
                "This may be quick, but it discourages the AI from checking missing context.",
            },
          ],
        },
        {
          id: "format",
          label: "Format",
          options: [
            {
              id: "table-summary",
              label: "Table and summary",
              text: "Use a small table, then give a short recommendation with the main tradeoff.",
              points: 20,
              feedback:
                "A table makes comparison easier, and a tradeoff summary keeps the recommendation useful.",
            },
            {
              id: "long-paragraph",
              label: "Long paragraph",
              text: "Write one long paragraph.",
              points: 5,
              feedback:
                "A long paragraph is harder to scan when comparing options.",
            },
          ],
        },
        {
          id: "example",
          label: "Example",
          options: [
            {
              id: "no-example",
              label: "No example",
              text: "No example needed.",
              points: 5,
              feedback:
                "Skipping examples can still work, but examples often improve the final structure.",
            },
            {
              id: "tradeoff-example",
              label: "Tradeoff example",
              text: "Example summary: Option A is cheaper, but Option B is more reliable for daily use.",
              points: 15,
              feedback:
                "An example shows the AI the kind of balanced comparison you want.",
            },
          ],
        },
      ],
    },
    {
      goal: "Create a prompt that asks for resume feedback without oversharing private details.",
      topic: "Job-search privacy",
      concept:
        "Job-search prompts are stronger when they include role, goal, relevant experience, privacy boundaries, output format, and examples.",
      categories: [
        {
          id: "role",
          label: "Role",
          options: [
            {
              id: "career-coach",
              label: "Career coach",
              text: "Act as a practical career coach.",
              points: 15,
              feedback:
                "A career-coach role fits resume feedback and keeps the advice focused on the application.",
            },
            {
              id: "dramatic-editor",
              label: "Dramatic editor",
              text: "Act as someone trying to make my story dramatic.",
              points: 3,
              feedback:
                "A dramatic role can exaggerate the resume instead of improving it honestly.",
            },
          ],
        },
        {
          id: "task",
          label: "Task",
          options: [
            {
              id: "rewrite-everything",
              label: "Rewrite everything",
              text: "Rewrite my entire resume for me.",
              points: 7,
              feedback:
                "That can be useful later, but feedback first helps the user understand what needs improvement.",
            },
            {
              id: "resume-feedback",
              label: "Resume feedback",
              text: "Review this resume summary and suggest improvements for a [job title] application.",
              points: 20,
              feedback:
                "This gives the AI a clear review task and ties feedback to a specific job target.",
            },
          ],
        },
        {
          id: "context",
          label: "Context",
          options: [
            {
              id: "job-context",
              label: "Role and goals",
              text: "The role is [job title], and I want feedback on clarity, skills, and whether my experience matches the posting.",
              points: 15,
              feedback:
                "This gives the AI the job target and the exact kind of feedback needed.",
            },
            {
              id: "no-context",
              label: "No context",
              text: "Make it better.",
              points: 3,
              feedback:
                "This is too vague. The AI has to guess what better means and what job the resume is for.",
            },
          ],
        },
        {
          id: "constraints",
          label: "Constraints",
          options: [
            {
              id: "privacy-boundaries",
              label: "Privacy boundaries",
              text: "Do not include my phone number, address, email, exact school schedule, or references' contact details.",
              points: 15,
              feedback:
                "Clear privacy boundaries help the AI avoid exposing sensitive information.",
            },
            {
              id: "personal-details",
              label: "Personal details",
              text: "Use all personal details so it sounds real.",
              points: 4,
              feedback:
                "A resume prompt should not require unnecessary private details to sound specific.",
            },
          ],
        },
        {
          id: "format",
          label: "Format",
          options: [
            {
              id: "long-paragraph",
              label: "Long paragraph",
              text: "Write one long paragraph.",
              points: 5,
              feedback:
                "Long paragraphs make it harder to compare strengths, gaps, and edits.",
            },
            {
              id: "bullet-feedback",
              label: "Bullet feedback",
              text: "Return 3 strengths, 3 improvements, and a short revised summary.",
              points: 20,
              feedback:
                "This format is easy to review and turns advice into concrete next steps.",
            },
          ],
        },
        {
          id: "example",
          label: "Example",
          options: [
            {
              id: "no-example",
              label: "No example",
              text: "No example needed.",
              points: 5,
              feedback:
                "This can still work, but an example makes the feedback style clearer.",
            },
            {
              id: "example-summary",
              label: "Example feedback",
              text: "Example feedback: Strong action verb, but add a measurable result.",
              points: 15,
              feedback:
                "A small example teaches the AI what kind of practical feedback you want.",
            },
          ],
        },
      ],
    },
  ],
};

promptBuilderContent.promptBuilderJr = {
    instructions:
      "Build a clear middle school prompt one block at a time.",
    submitLabel: "Check Prompt",
    starThresholds: [
      {
        stars: 3,
        minPercent: 85,
      },
      {
        stars: 2,
        minPercent: 65,
      },
      {
        stars: 1,
        minPercent: 40,
      },
    ],
    rounds: [
      {
        goal:
          "Create a prompt that helps you understand a confusing math step.",
        topic: "Math help",
        concept:
          "Good learning prompts ask AI to teach a process, not simply give answers.",
        categories: [
          {
            id: "role",
            label: "Helper Role",
            options: [
              {
                id: "patient-tutor",
                label: "Patient tutor",
                text: "Act as a patient middle school math tutor.",
                points: 15,
                feedback:
                  "This gives AI a helpful teaching role.",
              },
              {
                id: "answer-machine",
                label: "Answer machine",
                text: "Act as an answer machine.",
                points: 5,
                feedback:
                  "This points AI toward giving answers instead of teaching.",
              },
            ],
          },
          {
            id: "task",
            label: "Task",
            options: [
              {
                id: "teach-example",
                label: "Teach one example",
                text: "Teach me one similar example before I try my own problem.",
                points: 20,
                feedback:
                  "This supports learning and practice.",
              },
              {
                id: "solve-all",
                label: "Solve all",
                text: "Solve all of my homework problems.",
                points: 5,
                feedback:
                  "That skips the student's work.",
              },
            ],
          },
          {
            id: "context",
            label: "Context",
            options: [
              {
                id: "topic-context",
                label: "Class topic",
                text: "The topic is adding fractions with different denominators.",
                points: 15,
                feedback:
                  "A clear topic helps AI focus the explanation.",
              },
              {
                id: "no-context",
                label: "No context",
                text: "It is math.",
                points: 5,
                feedback:
                  "This is too broad to guide a useful explanation.",
              },
            ],
          },
          {
            id: "format",
            label: "Format",
            options: [
              {
                id: "step-hint",
                label: "Steps and hint",
                text: "Use short steps, then give me one hint for my actual problem.",
                points: 15,
                feedback:
                  "This asks for a clear format and keeps the student active.",
              },
              {
                id: "long-answer",
                label: "Long answer",
                text: "Write a long explanation.",
                points: 5,
                feedback:
                  "A long answer can be hard to follow without structure.",
              },
            ],
          },
        ],
      },
      {
        goal:
          "Create a prompt that helps a group plan a class presentation.",
        topic: "Group planning",
        concept:
          "Good project prompts clarify the goal, roles, and missing research instead of replacing the group.",
        categories: [
          {
            id: "role",
            label: "Helper Role",
            options: [
              {
                id: "project-coach",
                label: "Project coach",
                text: "Act as a project coach for a middle school group.",
                points: 15,
                feedback:
                  "This frames AI as a planning helper.",
              },
              {
                id: "slide-maker",
                label: "Slide maker",
                text: "Act as someone who makes the whole presentation for us.",
                points: 5,
                feedback:
                  "That shifts too much of the work to AI.",
              },
            ],
          },
          {
            id: "task",
            label: "Task",
            options: [
              {
                id: "plan-slides",
                label: "Plan slides",
                text: "Help us plan a 5-slide presentation with one role for each group member.",
                points: 20,
                feedback:
                  "This gives a clear task and keeps the group involved.",
              },
              {
                id: "write-script",
                label: "Write script",
                text: "Write the full script so we can copy it.",
                points: 5,
                feedback:
                  "Copying a full script is weaker than planning and practicing.",
              },
            ],
          },
          {
            id: "context",
            label: "Context",
            options: [
              {
                id: "topic-context",
                label: "Project topic",
                text: "Our topic is how plastic waste affects ocean animals.",
                points: 15,
                feedback:
                  "The topic gives AI something specific to organize.",
              },
              {
                id: "no-topic",
                label: "No topic",
                text: "It is for school.",
                points: 5,
                feedback:
                  "This does not give enough context.",
              },
            ],
          },
          {
            id: "format",
            label: "Format",
            options: [
              {
                id: "table",
                label: "Simple table",
                text: "Use a table with slide title, main idea, person responsible, and research question.",
                points: 15,
                feedback:
                  "A table makes the plan easy for a group to use.",
              },
              {
                id: "paragraph",
                label: "Paragraph",
                text: "Put everything in one paragraph.",
                points: 5,
                feedback:
                  "One paragraph is harder for a group to divide into tasks.",
              },
            ],
          },
        ],
      },
      {
        goal:
          "Create a prompt that helps you study vocabulary without just reading a list.",
        topic: "Study practice",
        concept:
          "Good study prompts ask for active recall, feedback, and small practice loops.",
        categories: [
          {
            id: "role",
            label: "Helper Role",
            options: [
              {
                id: "study-coach",
                label: "Study coach",
                text: "Act as a friendly study coach.",
                points: 15,
                feedback:
                  "This sets AI up to practice with the student.",
              },
              {
                id: "dictionary",
                label: "Dictionary",
                text: "Act as a dictionary.",
                points: 5,
                feedback:
                  "A dictionary role may define words but will not create much practice.",
              },
            ],
          },
          {
            id: "task",
            label: "Task",
            options: [
              {
                id: "quiz-one",
                label: "Quiz one at a time",
                text: "Quiz me on one word at a time and wait for my answer.",
                points: 20,
                feedback:
                  "This creates active practice instead of passive reading.",
              },
              {
                id: "define-all",
                label: "Define all",
                text: "Define all the words at once.",
                points: 5,
                feedback:
                  "Definitions alone are less useful than practice and feedback.",
              },
            ],
          },
          {
            id: "context",
            label: "Context",
            options: [
              {
                id: "word-list",
                label: "Word list",
                text: "Use these words from my class list: ecosystem, habitat, predator, consumer.",
                points: 15,
                feedback:
                  "The exact words keep the practice matched to class.",
              },
              {
                id: "any-words",
                label: "Any words",
                text: "Use random science words.",
                points: 5,
                feedback:
                  "Random words may not match the quiz.",
              },
            ],
          },
          {
            id: "format",
            label: "Feedback",
            options: [
              {
                id: "explain-missed",
                label: "Explain misses",
                text: "After each answer, tell me if I was right and explain what I missed in one sentence.",
                points: 15,
                feedback:
                  "This turns mistakes into learning.",
              },
              {
                id: "score-only",
                label: "Score only",
                text: "Only say right or wrong.",
                points: 5,
                feedback:
                  "A score alone gives less help than a short explanation.",
              },
            ],
          },
        ],
      },
    ],
};

export default promptBuilderContent;
