---
title: Line-Buffer Layer Fusion for FPGA CNN Acceleration
context: Research assistant, Santa Clara University · First-author paper, IEEE MCSoC-2026
date: 2026-06-01
end: present
featured: true
tech: [Vitis HLS, Vivado, PYNQ-Z2 (Zynq-7020), AXI DMA, C++]
repo: https://github.com/ImJ9y/Line-Buffer-Layer-Fusion-for-FPGA-CNN-Acceleration
link: https://doi.org/10.5281/zenodo.22065607
linkLabel: Source & data (Zenodo)
---
*An FPGA-Based CNN Accelerator Architecture Using Line-Buffer Layer Fusion for ADAS Applications*, with Prof. Radhika S. Grover.

I reordered the convolution so each 2×2 max-pooling window's four inputs are produced back to back, which removes the intermediate feature map and its buffer entirely. Compared with the same line-buffer design without fusion, it needs **3.29× fewer cycles** and **2.53× fewer LUTs**, with block RAM unchanged. On a PYNQ-Z2 board it classifies a traffic sign in **0.401 ms** (1,959 images/s), bit-exact against the fixed-point reference.
