---
title: xv6 Kernel Scheduling & System Calls
context: Operating systems, Santa Clara University
date: 2026-10-01
when: Fall 2026
tech: [C, RISC-V, QEMU]
---
Extended xv6, MIT's RISC-V teaching kernel:

- **System calls** for process, syscall and free-page statistics, using lock-protected kernel traversal and a `copyout` that rejects invalid pointers
- **Lottery and stride schedulers**, selectable at build time, passing all 53 xv6 usertests under each
- **Kernel-level threads** through `clone()`, with a user-level thread library and locks
