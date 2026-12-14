import assert from "node:assert/strict";
import test from "node:test";
import levels from "../data/levels.js";
import { normalizeSave } from "./appProgress.js";
import { applyLevelResult, createInitialProgress, getLevelsWithProgress } from "./progress.js";
import { selectLevelAttempt } from "./replayRounds.js";
import { getMaxPromptScore } from "./scoring.js";
import { createPracticeRounds } from "./targetedPractice.js";

const findLevel = (title) => levels.find((level) => level.title === title);

test("first plays use the original rounds and replays rotate after completion across reloads", () => {
  const level = findLevel("AI vs Human");
  const first = selectLevelAttempt(level);
  assert.equal(first.content.rounds, level.content.rounds);

  const legacy = normalizeSave({ completedLevelIds: [level.id], scoresByLevelId: { [level.id]: 320 } });
  const pathKey = "student:high-school";
  const progress = legacy.progressByPathId[pathKey];
  const [completed] = getLevelsWithProgress(levels, progress);
  const replay = selectLevelAttempt(completed);
  assert.equal(replay.content.rounds, level.content.replayRounds);
  assert.equal(selectLevelAttempt(completed).content.rounds, replay.content.rounds);

  const finished = applyLevelResult(progress, level.id, 280, 3, { playedReplayRounds: replay.playedReplayRounds });
  const restored = normalizeSave({ ...legacy, progressByPathId: { [pathKey]: finished } });
  const [restoredLevel] = getLevelsWithProgress(levels, restored.progressByPathId[pathKey]);
  assert.equal(restoredLevel.score, 320);
  assert.equal(selectLevelAttempt(restoredLevel).content.rounds, level.content.rounds);
  assert.equal(selectLevelAttempt(findLevel("Hallucination Hunt")), findLevel("Hallucination Hunt"));
});

test("alternate rounds bring new material with the same maximum scores and practice topics", () => {
  const voice = findLevel("AI vs Human").content;
  assert.equal(voice.replayRounds.length, voice.rounds.length);
  assert.equal(voice.replayRounds.filter((round) => round.correctAnswer === "ai").length, 4);
  assert.deepEqual(new Set(voice.replayRounds.map((round) => round.topic)), new Set(voice.rounds.map((round) => round.topic)));
  assert.equal(new Set([...voice.rounds, ...voice.replayRounds].map((round) => round.statement)).size, 16);

  const prompt = findLevel("Prompt Builder").content;
  assert.equal(prompt.replayRounds.length, prompt.rounds.length);
  const fresh = prompt.replayRounds.filter((round) => !prompt.rounds.includes(round));
  assert.equal(fresh.length, 4);
  assert.ok(fresh.every((round) => round.categories.length === 6 && getMaxPromptScore(round.categories) === 100));
  assert.equal(prompt.replayRounds.reduce((sum, round) => sum + getMaxPromptScore(round.categories), 0), 800);
});

test("targeted practice can revisit a missed replay scenario without duplicating shared rounds", () => {
  const level = findLevel("Prompt Builder");
  const missed = level.content.replayRounds[1];
  const progress = applyLevelResult(createInitialProgress(), level.id, 740, 3, {
    conceptResults: [{ topic: level.skill, concept: missed.concept, status: "review" }],
  });
  const [completed] = getLevelsWithProgress([level], progress);
  const practice = createPracticeRounds([completed], level.skill);
  assert.equal(practice[0].content.rounds[0], missed);

  const shared = level.content.rounds[0];
  const overlapping = { ...completed, content: { rounds: [shared], replayRounds: [shared, missed] } };
  assert.equal(createPracticeRounds([overlapping], level.skill).length, 2);
});
