---
title: Catch
context: AWS × INRIX Hack 2025 · Graduate Prize, AI track
date: 2025-10-25
tech: [Python, YOLOv8-pose, ByteTrack, Flask, AWS]
repo: https://github.com/ImJ9y/AWS-INRIX-Hack-Pack-2025
link: https://devpost.com/software/catch-sojatf
linkLabel: Devpost
---
Real-time fall detection to speed up emergency response for older adults. I built the detection backend: YOLOv8 pose estimation with ByteTrack tracking behind a multithreaded Flask API, feeding a three-state machine driven by torso angle and velocity. Switching to 17-point pose keypoints and smoothing the jittery signal cut false alarms by **60%** at over 30 FPS.
