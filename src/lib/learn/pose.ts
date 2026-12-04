// Forward kinematics for the faceless side-view figure used in the prayer lesson.
// Pure maths (no React / DOM) so it can be unit tested. The figure faces right (the Qibla).
import type { PoseKey } from "./prayer";

export interface PoseParams {
  /** pelvis position (y is negative = above the ground line y=0) */
  px: number;
  py: number;
  /** torso angle from vertical, clockwise (forward bow) positive */
  torso: number;
  /** head angle relative to the torso */
  head: number;
  /** upper arm angle relative to the torso's "down" direction, forward positive */
  uArm: number;
  /** forearm angle relative to the upper arm */
  fArm: number;
  /** thigh angle from straight down, forward positive */
  thigh: number;
  /** shin angle relative to the thigh */
  shin: number;
  /** foot direction (absolute): 90 = flat pointing forward */
  foot: number;
}

export interface Joints {
  pelvis: [number, number];
  shoulder: [number, number];
  neck: [number, number];
  head: [number, number];
  elbow: [number, number];
  hand: [number, number];
  knee: [number, number];
  ankle: [number, number];
  toe: [number, number];
}

export const LIMB = { torso: 44, shoulder: 38, neckHead: 13, upperArm: 22, foreArm: 20, thigh: 30, shin: 30, foot: 14 };

const rad = (d: number) => (d * Math.PI) / 180;
// unit vector for an angle measured from straight DOWN, forward (+x) positive
const down = (deg: number): [number, number] => [Math.sin(rad(deg)), Math.cos(rad(deg))];
// unit vector for an angle measured from straight UP, clockwise positive
const up = (deg: number): [number, number] => [Math.sin(rad(deg)), -Math.cos(rad(deg))];
const add = (p: [number, number], v: [number, number], len: number): [number, number] => [p[0] + v[0] * len, p[1] + v[1] * len];

export function computeJoints(p: PoseParams): Joints {
  const pelvis: [number, number] = [p.px, p.py];
  const shoulder = add(pelvis, up(p.torso), LIMB.shoulder);
  const neck = add(pelvis, up(p.torso), LIMB.torso);
  const head = add(neck, up(p.torso + p.head), LIMB.neckHead);
  // arm angles are given relative to the torso's down direction (= world -torso)
  const upperWorld = p.uArm - p.torso;
  const elbow = add(shoulder, down(upperWorld), LIMB.upperArm);
  const hand = add(elbow, down(upperWorld + p.fArm), LIMB.foreArm);
  const knee = add(pelvis, down(p.thigh), LIMB.thigh);
  const ankle = add(knee, down(p.thigh + p.shin), LIMB.shin);
  const toe = add(ankle, down(p.foot), LIMB.foot);
  return { pelvis, shoulder, neck, head, elbow, hand, knee, ankle, toe };
}

export const POSES: Record<PoseKey, PoseParams> = {
  qiyam: { px: 0, py: -62, torso: 0, head: 0, uArm: 15, fArm: 80, thigh: 0, shin: 0, foot: 90 },
  takbir: { px: 0, py: -62, torso: 0, head: 0, uArm: 110, fArm: 50, thigh: 0, shin: 0, foot: 90 },
  rise: { px: 0, py: -62, torso: 0, head: 0, uArm: 4, fArm: 4, thigh: 0, shin: 0, foot: 90 },
  ruku: { px: -22, py: -60, torso: 88, head: -5, uArm: 46, fArm: 0, thigh: 22, shin: -22, foot: 90 },
  sujood: { px: -17, py: -29.6, torso: 98.5, head: 35.5, uArm: 108.5, fArm: 80, thigh: 35, shin: -120, foot: -120 },
  sit: { px: -3.5, py: -14.3, torso: 0, head: 0, uArm: 15, fArm: 25, thigh: 72, shin: -167, foot: -95 },
  taslim: { px: -3.5, py: -14.3, torso: 0, head: 0, uArm: 15, fArm: 25, thigh: 72, shin: -167, foot: -95 },
};

const KEYS = Object.keys(POSES.qiyam) as (keyof PoseParams)[];

/** Linear interpolation between two poses, t in [0,1]. */
export function lerpPose(a: PoseParams, b: PoseParams, t: number): PoseParams {
  const out = {} as PoseParams;
  for (const k of KEYS) out[k] = a[k] + (b[k] - a[k]) * t;
  return out;
}

export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
