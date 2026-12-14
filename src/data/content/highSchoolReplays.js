export const aiVsHumanReplay = [
  {
    statement: "Volunteering at the community garden strengthened my communication skills and deepened my appreciation for collaborative problem-solving.",
    correctAnswer: "ai",
    feedback: {
      correct: "The sentence names broad benefits but gives no example of a problem or what the writer did.",
      incorrect: "Look at what could be swapped out. The same phrasing could fit almost any volunteer activity.",
    },
    topic: "Generic achievement writing",
    concept: "A list of achievements sounds generic when it leaves out the actions that earned them.",
  },
  {
    statement: "I used to sort the library returns by color until Ms. Chen asked me how I expected anyone to find the books again.",
    correctAnswer: "human",
    feedback: {
      correct: "A named person, a concrete mistake, and its consequence give this sample a personal voice.",
      incorrect: "Notice the small, unflattering detail. It tells you more about this writer's experience than a polished summary would.",
    },
    topic: "Specific personal memory",
    concept: "Specific actions and consequences can make a memory feel lived-in.",
  },
  {
    statement: "Hi Mr. Ortiz, could I bring my sketchbook to your classroom before lunch Thursday? My science group booked the lab after school, and I promised to stay to clean up.",
    correctAnswer: "human",
    feedback: {
      correct: "The schedule and prior commitment explain why the student is asking their teacher about a different time.",
      incorrect: "The direct request includes a concrete time and a reason that matters to the reader.",
    },
    topic: "Specific teacher email",
    concept: "A convincing message often includes the specific constraint the recipient needs to know.",
  },
  {
    statement: "School uniforms remain a multifaceted issue that requires a careful balance between individual expression and the collective needs of the school community.",
    correctAnswer: "ai",
    feedback: {
      correct: "It sounds balanced and formal, but leaves both sides abstract and takes no position.",
      incorrect: "Ask what the writer actually argues. The sentence mainly presents two familiar sides in polished language.",
    },
    topic: "Formulaic essay language",
    concept: "A polished opening can still lack a distinct argument or concrete evidence.",
  },
  {
    statement: "I wanted to cut the quiet scene from our film until our classmates laughed right at the pause I thought was too long.",
    correctAnswer: "human",
    feedback: {
      correct: "The writer describes a specific moment that challenged their own judgment and changed their mind.",
      incorrect: "Notice the unexpected audience reaction and how it relates to the writer's earlier opinion.",
    },
    topic: "Reflective revision",
    concept: "A concrete reason for changing your mind conveys more voice than simply saying you grew.",
  },
  {
    statement: "Please accept my sincere apologies for any inconvenience caused by my delayed response. I appreciate your patience and understanding in this matter.",
    correctAnswer: "ai",
    feedback: {
      correct: "The apology is polite but generic. It gives no context or next step for the recipient.",
      incorrect: "Look for details that tie it to one real exchange. The wording works almost unchanged for any delayed reply.",
    },
    topic: "Template wording",
    concept: "Polite wording becomes more useful when it addresses the particular situation and next step.",
  },
  {
    statement: "Leveraged strong organizational abilities to enhance team efficiency and support the successful execution of a school event.",
    correctAnswer: "ai",
    feedback: {
      correct: "The resume-style verbs sound impressive, but the writer leaves out the event, the work, and the result.",
      incorrect: "Try to picture the job described here. The line gives very little evidence of what the person actually did.",
    },
    topic: "Resume-style generality",
    concept: "Resume writing gets stronger when a reader can identify the action and its result.",
  },
  {
    statement: "My first debate cards had whole paragraphs copied on them. By the last meet I could fit each argument on one index card and still find the quote I needed.",
    correctAnswer: "human",
    feedback: {
      correct: "The before-and-after detail shows a change in a real habit, and the example makes that growth easy to picture.",
      incorrect: "Look at how the writer shows improvement through the index cards and what they could do by the end.",
    },
    topic: "Lived growth detail",
    concept: "Specific before-and-after details make a growth story feel personal.",
  },
];

// Each replay round uses the same six blocks and point limits as the original lesson.
const block = (id, label, points, options) => ({
  id,
  label,
  options: options.map(([optionId, optionLabel, text, stronger, feedback]) => ({
    id: optionId,
    label: optionLabel,
    text,
    points: stronger ? points : 5,
    feedback,
  })),
});

export const promptBuilderReplay = [
  {
    goal: "Build a prompt that helps a student revise their own argument about the school phone policy.",
    concept: "Revision prompts are more useful when they name the specific weakness and give the writer control over the final wording.",
    categories: [
      block("role", "Role", 15, [
        ["debate-partner", "Debate partner", "Act as a debate partner defending the opposite side.", false, "A debate partner can surface objections, but this task calls for feedback on your draft."],
        ["writing-coach", "Writing coach", "Act as a writing coach giving feedback on my draft.", true, "A coach can help you revise while keeping ownership of your wording."],
      ]),
      block("task", "Task", 20, [
        ["check-evidence", "Check the evidence", "Flag where my evidence fails to support the claim and suggest questions I can use to revise.", true, "This asks for a specific check and a way to act on the feedback."],
        ["polish-style", "Polish the style", "Suggest ways to make the paragraph sound more persuasive.", false, "Style suggestions can help, but they may leave the evidence gap untouched."],
      ]),
      block("context", "Context", 15, [
        ["topic-only", "Policy topic", "My paragraph is about the school's phone policy.", false, "The topic helps, but the coach needs to see the claim and evidence you want checked."],
        ["claim-and-source", "Claim and source", "My claim is that phone-free lunch can improve conversation, and my draft cites an anonymous student survey.", true, "The claim and source give the AI something specific to evaluate."],
      ]),
      block("constraints", "Constraints", 15, [
        ["no-rewrite", "Keep your own words", "Keep my wording intact and flag any claims that need a source.", true, "These boundaries protect your voice and keep unsupported claims visible."],
        ["stay-short", "Keep it short", "Keep your feedback short enough to read in two minutes.", false, "A time limit helps with pacing but leaves the AI free to rewrite or add evidence."],
      ]),
      block("format", "Format", 20, [
        ["one-paragraph", "Brief paragraph", "Give me one paragraph of overall feedback.", false, "A summary can be useful, but it may be hard to connect comments to specific claims."],
        ["claim-table", "Claim and evidence table", "Use a table with columns for claim, evidence, and revision question.", true, "The table connects each revision question to the claim it improves."],
      ]),
      block("example", "Example", 15, [
        ["question-example", "Revision question", "Example: Does the survey show changes in conversation, or only what students prefer?", true, "The example models checking what the evidence actually measures."],
        ["tone-example", "Style example", "Example: Make your wording more confident.", false, "This shows a tone suggestion, but confidence alone cannot strengthen evidence."],
      ]),
    ],
  },
  {
    goal: "Build a prompt that helps a group plan a two-day museum exhibit project with limited supplies.",
    concept: "Planning prompts work better when they describe the resources, deadlines, and dependencies that shape the plan.",
    categories: [
      block("role", "Role", 15, [
        ["project-planner", "Project planner", "Act as a project planner helping a small student team.", true, "This role fits a task that needs priorities, assignments, and handoffs."],
        ["museum-curator", "Museum curator", "Act as a museum curator who recommends exhibit ideas.", false, "A curator can help with the exhibit concept, but this group needs an execution plan."],
      ]),
      block("task", "Task", 20, [
        ["brainstorm-exhibit", "Brainstorm displays", "Suggest ways to present our exhibit.", false, "Display ideas are useful, but they do not help the group divide and finish the work."],
        ["plan-tasks", "Plan the work", "Break the exhibit into tasks and identify what needs to be finished first.", true, "This addresses both the work and the order the group needs to do it in."],
      ]),
      block("context", "Context", 15, [
        ["time-and-materials", "Time and materials", "We have four students, two class periods, one poster board, and no printer.", true, "The plan can now account for the team size, time, and available materials."],
        ["general-exhibit", "General context", "We are a group making a school exhibit soon.", false, "The goal is clear, but the AI still has to guess about time and supplies."],
      ]),
      block("constraints", "Constraints", 15, [
        ["even-workload", "Split the workload", "Give everyone roughly the same amount of work.", false, "Fairness matters, but the plan also needs to fit available time and materials."],
        ["fit-resource-limits", "Use what's available", "Use only our listed supplies and leave the last ten minutes for setup.", true, "These limits keep the schedule realistic and leave time for a needed step."],
      ]),
      block("format", "Format", 20, [
        ["task-board", "Task board", "Return a table with task, owner, due time, and dependency columns.", true, "The format makes assignments and dependencies easy to check."],
        ["two-paragraphs", "Two-day summary", "Write a short paragraph describing each day's work.", false, "A summary gives the schedule shape but may hide ownership and dependencies."],
      ]),
      block("example", "Example", 15, [
        ["item-example", "Broad task example", "Example: Work on the exhibit on day one.", false, "This leaves the owner and next step unclear."],
        ["handoff-example", "Handoff example", "Example: Draft labels in period one so the layout lead can place them in period two.", true, "The example shows how one task enables another."],
      ]),
    ],
  },
  {
    goal: "Build a prompt that helps a student compare two internship postings before applying.",
    concept: "A comparison is more useful when both options are judged by the same criteria and missing information is clearly marked.",
    categories: [
      block("role", "Role", 15, [
        ["recruiter", "Recruiter", "Act as a recruiter looking for ways to attract applicants.", false, "A recruiter can explain a pitch, but the student's goal is to evaluate both opportunities."],
        ["career-coach", "Career coach", "Act as a career coach helping me weigh the two openings.", true, "This role puts the student's needs and the comparison first."],
      ]),
      block("task", "Task", 20, [
        ["compare-posts", "Compare and flag gaps", "Compare the two postings and flag details I should verify before applying.", true, "This asks the AI to compare evidence and surface open questions."],
        ["rank-by-title", "Rank by title", "Rank the postings by how impressive the titles sound.", false, "A title provides little evidence about the work or how the role fits your goals."],
      ]),
      block("context", "Context", 15, [
        ["priorities", "Your priorities", "I need a weekday commute under 45 minutes and want supervised practice with spreadsheet analysis.", true, "The priorities give the comparison criteria tied to the student's needs."],
        ["broad-goal", "General goal", "I want an internship that will look good on my resume.", false, "This goal is broad enough that the AI may guess what makes a role worthwhile."],
      ]),
      block("constraints", "Constraints", 15, [
        ["infer-details", "Estimate missing details", "Make reasonable guesses where the postings are incomplete.", false, "Inferred details could make an uncertain option look like a confirmed fit."],
        ["mark-unknown", "Mark unknown details", "Use only the posting text and mark missing details as unknown.", true, "This separates evidence from questions the student still needs to ask."],
      ]),
      block("format", "Format", 20, [
        ["two-summaries", "Two summaries", "Write one short summary for each posting.", false, "Summaries are useful, but side-by-side criteria make tradeoffs easier to compare."],
        ["side-by-side", "Side-by-side comparison", "Make a table with one row per criterion and end with two follow-up questions.", true, "Matching rows and follow-up questions support a fair decision."],
      ]),
      block("example", "Example", 15, [
        ["unknown-example", "Unknown detail", "Example: Supervision is not stated; ask who reviews an intern's work.", true, "It models how to turn a missing fact into a useful question."],
        ["ranking-example", "Ranking example", "Example: Pick whichever program sounds more prestigious.", false, "Prestige alone does not show whether the program meets the student's priorities."],
      ]),
    ],
  },
  {
    goal: "Build a prompt that helps a student practice interpreting graphs before a science quiz.",
    concept: "A study prompt can support learning by matching the assigned skill and waiting for the student to think before showing an explanation.",
    categories: [
      block("role", "Role", 15, [
        ["quiz-tutor", "Practice tutor", "Act as a tutor who asks a question and waits for my reasoning.", true, "This role gives the student an active part in each round of practice."],
        ["review-lecturer", "Review lecturer", "Act as a lecturer summarizing everything I should know.", false, "A lecture can refresh concepts, but it gives less practice applying them."],
      ]),
      block("task", "Task", 20, [
        ["give-definitions", "Review terms", "Summarize common graph terms and give me a glossary.", false, "Definitions can help, but the learner needs to practice making interpretations."],
        ["interpret-graphs", "Practice interpretation", "Give me short graph descriptions and ask what conclusion each one supports.", true, "This asks the student to practice the skill they will use on the quiz."],
      ]),
      block("context", "Context", 15, [
        ["specific-gap", "Specific study gap", "I can read the axes, but I confuse a trend with proof that one variable caused the other.", true, "This context targets the distinction the student needs to practice."],
        ["quiz-only", "Quiz tomorrow", "I have a science quiz tomorrow.", false, "The timing is clear, but the AI still has to guess which graph skill needs work."],
      ]),
      block("constraints", "Constraints", 15, [
        ["answers-later", "Wait for your answer", "Wait for my answer before explaining. If I get stuck, give me one hint.", true, "The student gets to reason before seeing the explanation."],
        ["include-key", "Show the answer key", "Put the answer and explanation under each practice item.", false, "A visible key can help later, but it makes it harder to try the question independently."],
      ]),
      block("format", "Format", 20, [
        ["all-at-once", "Worksheet", "Put all the questions in one worksheet.", false, "A worksheet is useful for independent study, but this learner asked for interactive practice."],
        ["one-at-a-time", "One item at a time", "Show the graph description, the question, and a pause for my answer, one item at a time.", true, "The format matches the turn-by-turn tutoring goal."],
      ]),
      block("example", "Example", 15, [
        ["terms-example", "Definition example", "Example: Define the horizontal axis.", false, "The example checks vocabulary the student already understands."],
        ["reasoning-example", "Reasoning example", "Example: Both values rose. What additional evidence would you need to claim that one caused the other?", true, "It models the specific reasoning the quiz practice should develop."],
      ]),
    ],
  },
];
