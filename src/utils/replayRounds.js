export function selectLevelAttempt(level) {
  const { replayRounds } = level.content ?? {};
  if (!replayRounds?.length) return level;

  // The latest completed run sets the next rotation, so leaving early keeps the same set.
  const playedReplayRounds = Boolean(level.completed && !level.reviewSummary?.playedReplayRounds);
  return {
    ...level,
    playedReplayRounds,
    content: playedReplayRounds ? { ...level.content, rounds: replayRounds } : level.content,
  };
}
