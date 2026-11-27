---
title: 2×2 Ethernet Switch Verification Environment
context: Chip verification project
date: 2026-03-27
tech: [SystemVerilog, Constrained-random verification]
repo: https://github.com/ImJ9y/Ethernet-Switch-2x2-Verification-Environment-SystemVerilog
---
A transaction-level SystemVerilog testbench that checks a 2×2 Ethernet switch routes packets correctly between its ports. Constrained-random packets flow from a generator and driver through the switch to a monitor and scoreboard, with end-to-end CRC checks for data integrity and ordering.
