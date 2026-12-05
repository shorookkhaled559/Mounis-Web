import { describe, expect, it } from "vitest";
import { PRAYER_STEPS, RAKAAT } from "./prayer";
import { POSES, computeJoints, lerpPose } from "./pose";
import { QUIZZES } from "./quizzes";
import { WUDU_STEPS } from "./wudu";
import { AQEEDAH_STEPS } from "./aqeedah";
import { TAJWEED_STEPS } from "./tajweed";
import { TOPICS } from "./topics";
import { TOPIC_SLUGS } from "./types";
import {
  EMPTY_PROGRESS, parseProgress, rankOf, starsFor, totalPoints, withLesson, withQuizScore, quizPoints,
} from "./progress";
import { PATH, isLevelUnlocked, isNodeDone, levelProgress } from "./path";

describe("content integrity", () => {
  it("every topic slug has exactly one topic", () => {
    expect(TOPICS.map((t) => t.slug).sort()).toEqual([...TOPIC_SLUGS].sort());
  });
  it("every quiz question has a valid answer and both languages", () => {
    for (const quiz of QUIZZES) {
      for (const q of quiz.questions) {
        expect(q.options.length).toBe(4);
        expect(q.answer >= 0 && q.answer < q.options.length).toBe(true);
        expect(q.q.ar.length > 0 && q.q.en.length > 0).toBe(true);
        expect(q.explain.ar.length > 0 && q.explain.en.length > 0).toBe(true);
      }
    }
  });
  it("question and option ids are unique within a quiz", () => {
    for (const quiz of QUIZZES) expect(new Set(quiz.questions.map((q) => q.id)).size).toBe(quiz.questions.length);
  });
  it("every prayer step uses a defined pose", () => {
    for (const s of PRAYER_STEPS) expect(POSES[s.pose] !== undefined).toBe(true);
  });
  it("aqeedah covers the six pillars plus the intro, all with evidence", () => {
    expect(AQEEDAH_STEPS.length).toBe(7);
    expect(AQEEDAH_STEPS.slice(1).every((s) => !!s.say)).toBe(true);
    expect(new Set(AQEEDAH_STEPS.map((s) => s.id)).size).toBe(7);
  });
  it("tajweed steps have unique ids and every noon rule scene names its rule and letter", () => {
    expect(new Set(TAJWEED_STEPS.map((s) => s.id)).size).toBe(TAJWEED_STEPS.length);
    for (const s of TAJWEED_STEPS.filter((x) => x.rule)) {
      expect(!!(s.next && s.word)).toBe(true);
    }
    expect(TAJWEED_STEPS.filter((s) => s.rule).map((s) => s.rule)).toEqual(["izhar", "idgham", "iqlab", "ikhfa"]);
  });
  it("wudu has 9 steps with unique ids", () => {
    expect(WUDU_STEPS.length).toBe(9);
    expect(new Set(WUDU_STEPS.map((s) => s.id)).size).toBe(9);
  });
  it("daily rak'at are 2, 4, 4, 3, 4", () => {
    expect(RAKAAT.map((r) => r.count)).toEqual([2, 4, 4, 3, 4]);
  });
});

describe("pose kinematics", () => {
  it("standing figure: feet on the ground, head above the pelvis", () => {
    const j = computeJoints(POSES.qiyam);
    expect(Math.round(j.ankle[1])).toBe(-2);
    expect(j.head[1] < j.pelvis[1]).toBe(true);
  });
  it("in sujood the head is lower than the pelvis", () => {
    const j = computeJoints(POSES.sujood);
    expect(j.head[1] > j.pelvis[1]).toBe(true);
  });
  it("no pose sinks far below the ground line", () => {
    for (const p of Object.values(POSES)) {
      const j = computeJoints(p);
      for (const pt of Object.values(j)) expect(pt[1] < 12).toBe(true);
    }
  });
  it("lerp hits both ends", () => {
    expect(lerpPose(POSES.qiyam, POSES.ruku, 0)).toEqual(POSES.qiyam);
    expect(lerpPose(POSES.qiyam, POSES.ruku, 1)).toEqual(POSES.ruku);
  });
});

describe("progress", () => {
  it("parses garbage safely", () => {
    expect(parseProgress(null)).toEqual(EMPTY_PROGRESS);
    expect(parseProgress("not json")).toEqual(EMPTY_PROGRESS);
    expect(parseProgress('{"lessons":["hack",5,"wudu","wudu"],"quizzes":{"quiz-wudu":99,"x":1}}')).toEqual({ lessons: ["wudu"], quizzes: {} });
  });
  it("keeps only the best quiz score (no point farming)", () => {
    let p = withQuizScore(EMPTY_PROGRESS, "quiz-wudu", 4);
    p = withQuizScore(p, "quiz-wudu", 2);
    expect(p.quizzes["quiz-wudu"]).toBe(4);
    expect(totalPoints(p)).toBe(40);
  });
  it("perfect score earns the bonus", () => {
    expect(quizPoints("quiz-wudu", 6)).toBe(85);
  });
  it("lessons count once", () => {
    const p = withLesson(withLesson(EMPTY_PROGRESS, "wudu"), "wudu");
    expect(totalPoints(p)).toBe(50);
  });
  it("ranks and stars", () => {
    expect(rankOf(0).key).toBe("beginner");
    expect(rankOf(80).key).toBe("learner");
    expect(rankOf(1000).pct).toBe(100);
    expect([starsFor(6, 6), starsFor(5, 6), starsFor(3, 6), starsFor(1, 6)]).toEqual([3, 2, 1, 0]);
  });
});

describe("path", () => {
  it("intermediate unlocks only after all beginner nodes", () => {
    expect(isLevelUnlocked(0, EMPTY_PROGRESS)).toBe(true);
    expect(isLevelUnlocked(1, EMPTY_PROGRESS)).toBe(false);
    let p = EMPTY_PROGRESS;
    p = withLesson(withLesson(p, "wudu"), "prayer");
    for (const q of QUIZZES) p = withQuizScore(p, q.id, 0);
    expect(PATH[0].nodes.every((n) => isNodeDone(n, p))).toBe(true);
    expect(isLevelUnlocked(1, p)).toBe(true);
    expect(levelProgress(PATH[0], p)).toEqual({ done: 5, total: 5 });
    // the advanced level stays closed while the intermediate one has no published content
    expect(isLevelUnlocked(2, p)).toBe(false);
    // ...and opens once the published intermediate lesson and quiz are done
    p = withQuizScore(withLesson(p, "aqeedah"), "quiz-aqeedah", 3);
    expect(isLevelUnlocked(2, p)).toBe(false);
    p = withQuizScore(withLesson(p, "tajweed"), "quiz-tajweed", 3);
    expect(isLevelUnlocked(2, p)).toBe(true);
  });
});
