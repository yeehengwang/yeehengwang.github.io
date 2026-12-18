---
permalink: /
title: "About - Yiheng Wang"
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>
# 👋 About Me
**Hello! I'm Yiheng Wang (王一衡).** 👋 I’m a **third-year Ph.D. Student** at the **School of Artificial Intelligence, The Chinese University of Hong Kong, Shenzhen,** supervised by **[Prof. Tsung-Hui Chang](https://myweb.cuhk.edu.cn/changtsunghui/Home)**, **[Prof. Ye Xue](https://yokoxue.github.io/)** and **[Prof. Tianshu Yu](https://mypage.cuhk.edu.cn/academics/yutianshu/)**.

🎓 Prior to that, I hold a **master's degree** from the **Department of Electrical and Computer Engineering, National University of Singapore**, where I was fortunately mentored by **[Dr. Yongchen Jing](https://ycjing.github.io/)** and **[Dr. Jingwen Ye](https://jngwenye.github.io/)**, under the supervision of **[Prof. Xinchao Wang](https://sites.google.com/site/sitexinchaowang//)**. I received my **bachelor’s degree** from the **School of Electronic Engineering, Xidian University**.
<!-- For more details, please see my **[CV](files/cv_20250305.pdf)**.   -->

🤖 I'm passionate about **Artificial General Intelligence (AGI)** and 🎵 **Music**. My research interests include **Generative Wireless World Model** and **Learning-based Optimization (L2O)**.

🎸 My favorite artists include **David Tao** (陶吉吉), **Khalil Fong** (方大同). 

🚀 Let’s connect and talk about **AI, R&B music, or anything cool!** 😎

# Research Direction

## Multimodal Wireless Physical Field Learning

My research focuses on point-cloud-assisted wireless field learning, Gaussian scatterer modeling, and multimodal statistical channel reconstruction.

I investigate how dense environmental geometry and sparse wireless measurements can be jointly utilized to discover propagation-relevant structures and learn compact representations of wireless physical fields.

A particular focus of my research is incorporating environmental point clouds into wireless field learning beyond conventional spatial initialization.

- [MM-LSCM](https://yeehengwang.github.io/MM-LSCM/) — Point Clouds as a Learning Modality
- [RadSplatter / RadCloudSplat](https://yeehengwang.github.io/RadCloudSplat/) — Learning Effective Gaussian Scatterers
- [PC-TGS](https://yeehengwang.github.io/PC-TGS/) — Gaussian Scatterers for Angular-Domain Prediction

[Unified Research Overview](https://yeehengwang.github.io/Point-Cloud-Assisted-Wireless-Physical-Field-Learning/)

# 📖 Educations
- *2024.09 - Present*, Ph.D. in the School of Artificial Intelligence, The Chinese University of Hong Kong, Shenzhen, China.
- *2025.11 - Present*, Visiting Ph.D. student, School of Intelligent Systems Engineering, Sun Yat-Sen University (SYSU), Shenzhen, China.
- *2023.08 - 2024.08*, M.Sc. in the Department of Electrical and Computer Engineering, National University of Singapore (NUS), Singapore.
- *2019.09 - 2023.06*, B.S. in School of Electronic Engineering, Xidian University (XDU), Xi'an, China.
- *2022.08 - 2023.06*, Visiting Student at the National University of Singapore Research Institute (NUSRI), Suzhou, China. 



# 🔥 News
<!-- - *2025.03*: &nbsp;🚀🚀 I joined <img src="images/Taobao.png" alt="TAOBAO&TMALL Group" width="70"/> as an Algorithm Engineer!   -->
- *2026.10*: &nbsp;🚀🚀 Give a oral presentation in **Greater Bay Area Graduate Research Forum 2026**, Shenzhen, China!  
- *2026.06*: &nbsp;🎉🎉 One paper is accepted by **IEEE Transactions On Wireless Communication**!  
- *2025.12*: &nbsp;🎉🎉 One paper is accepted by **IEEE INFOCOM 2026**!  
- *2025.11*: &nbsp;🧩🔬 I joined **Sun Yat-Sen University** <img src="images/SYSU.png" alt="SYSU Shenzhen" width="100"/> based in Shenzhen, China as a Visiting Ph.D. Student!  
- *2025.11*: &nbsp;🎉🎉 One paper is accepted by **IEEE Globecom Workshops 2025**!  
- *2025.05*: &nbsp;🎉🎉 One paper is accepted by **ICML 2025**!
- *2025.02*: &nbsp;🎉🎉 One paper is accepted by **IEEE Transactions On Wireless Communication**!
- *2024.05*: &nbsp;🔍💡 I joined **Centre for Frontier AI Research (CFAR), AStar** <img src="images/CFAR.png" alt="AStar CFAR" width="100"/> based in Singapore as a Research Intern!  
- *2023.11*: &nbsp;🎉🎉 One paper is accepted by **IEEE ICC 2024**!  
- *2023.06*: &nbsp;🎯📚 I joined **Shenzhen Research Institute of Big Data (SRIBD)** <img src="images/logo1.png" alt="SRIBD" width="100"/> based in Shenzhen, China as a Research Intern! 
- *2023.02*: &nbsp;🎉🎉 One challenge report paper is accepted by **CVPR 2023**!
- *2022.08*: &nbsp;💼🌍 I joined **National University of Singapore Research Institute (NUSRI)** <img src="images/Suzhou.jpg" alt="NUSRI" width="80"/> based in Suzhou, China as a Visiting Student and Research Intern!   
<!-- - *2022.07*: &nbsp;🧩🔬 I joined <img src="images/SAIL.jpg" alt="SAIL Lab" width="80"/> as a Research Intern!   -->
<!-- - *2022.05*: &nbsp;💼🌍 I joined <img src="images/Microsoft.jpg" alt="Microsoft" width="80"/> as an Applied Scientist Intern!   -->

# 📝 Selected Publications 

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">IEEE TWC</div><img src='images/FINAL2.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**PC-TGS: Point-Cloud-Assistant Localized Statistical Channel Prediction by Tangent Gaussian Splatting**

*Authors:   Ye Xue, **Yiheng Wang**, Xinhua Shao, Qi Yan, Shutao Zhang, Tsung-Hui Chang*

[**Paper Link**](https://arxiv.org/abs/2606.18734)|[**Code Link**](https://github.com/yeehengwang/PC-TGS) | [**Project Link**](https://yeehengwang.github.io/PC-TGS/)
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">IEEE INFOCOM 2026</div><img src='images/FINAL1.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**RadCloudSplat: Scatterer-Driven 3D Gaussian Splatting with Point-Cloud Priors for Radiomap Extrapolation**  
*Formerly RadSplatter. Original preprint: February 18, 2025.*

*Authors:  **Yiheng Wang**, Ye Xue, Shutao Zhang, Hongmiao Fan, Tsung-Hui Chang*

[**Paper Link**](https://arxiv.org/abs/2502.12686)|[**Code Link**](https://github.com/yeehengwang/RadCloudSplat) | [**Project Link**](https://yeehengwang.github.io/RadCloudSplat/)
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">IEEE Globecom Workshops 2025</div><img src='images/GB_RT_NEW.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**Multi-Modal Neural Radio Radiance Field for Localized Statistical Channel Modelling**

*Authors:  **Yiheng Wang**, Shutao Zhang, Ye Xue, Tsung-Hui Chang*

[**Paper Link**](https://arxiv.org/abs/2508.06054) |[**Code Link**](https://github.com/yeehengwang/MM-LSCM) | [**Project Link**](https://yeehengwang.github.io/MM-LSCM/)
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">IEEE TWC</div><img src='images/TWC.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**GNN-based Structured Bayesian Inference for Multi-grid Localized Statistical Channel Modeling**

*Authors: **Yiheng Wang**, Ye Xue, Shutao Zhang, Tsung-Hui Chang*

[**Paper Link**](https://ieeexplore.ieee.org/abstract/document/10924577)
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICML 2025</div><img src='images/ROS.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**ROS: A GNN-based Relax-Optimize-and-Sample Framework for Max-k-Cut Problems**

*Authors: Yeqing Qiu, Ye Xue, Akang Wang, **Yiheng Wang**, Qingjiang Shi, Zhi-Quan Luo*

[**Paper Link**](https://arxiv.org/abs/2412.05146)|[**Code Link**](https://github.com/NetSysOpt/ROS)
</div>
</div>


# 🎖 Honors and Awards
- *2026.10* Third Prize in the Science and Engineering of Academic Oral Presentation, Greater Bay Area Graduate Research Forum 2026, Shenzhen, China.
- *2025.10* SRIBD Doctoral Scholarship (Gold Class), Shenzhen Research Institute of Big Data (SRIBD), Shenzhen, China.
- *2024.08* CFAR Internship Award for Research Excellence, Centre for Frontier AI Research (CFAR), AStar, Singapore. 
- *2023.06* Overseas Study Scholarship for Outstanding Graduates, Xidian University, Xi'an, China. 

# 💼 Others

**Reviewer**
- IEEE Transactions on Mobile Computing (TMC)
- IEEE Transactions on Big Data (TBD) 
- IEEE The International Conference on Acoustics, Speech and Signal Processing (ICASSP)
- IEEE The International Conference on Communication (ICC)

**Teaching**
- TA, DDA 2001 Introduction to Data Science (Optimization Part), Spring 2025
- Lead TA, DDA 6112 Stochastic Optimization, Fall 2025
- Lead TA, AIE 6003 Optimization for Machine Learning, Spring 2026

**My Best Friends' Homepage**
- **[Xiaobo Liu](https://rorschaches.github.io/)**, a Ph.D. Student on Wireless Network Optimization at CUHK-Shenzhen
- **[Yeqing Qiu](https://qyqyqyqyqyq.github.io/)**, a Ph.D. Student on Learning-based Optimization (L2O) at CUHK-Shenzhen
- **[Haochuan Li](https://haochuan-li.github.io/)**, a LLM Recomendation Scientist in Alibaba
- **[Gang Zhu](https://stkosavage.github.io/about/)**, a LLM Safety Scientist in Wechat
- **[Yingxiao Wang](https://wangyingxiao.cn/)**, a Ph.D. student on Mathematical Optimization at CUHK-Shenzhen






