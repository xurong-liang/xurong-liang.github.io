---
title: "Research"
permalink: /research/
description: "Research in efficient recommender systems, large language models and adaptive inference, and responsible and inclusive AI."
---

My research examines how machine learning can deliver useful personalization under constraints on data, memory, and computation. Three interconnected directions connect my published work with the research agenda of my Research Officer appointment.

## Efficient and Scalable Recommender Systems

Large user and item populations make embedding storage and graph computation central challenges for recommender systems. I study lightweight representations and model architectures that can scale while retaining the relationships needed for personalization.

My published work on [CERP]({{ '/publications/#cerp' | relative_url }}), [LEGCF]({{ '/publications/#legcf' | relative_url }}), and [LERG]({{ '/publications/#lerg' | relative_url }}) investigates compositional embeddings, pruning, and graph-based collaborative filtering. These projects connect representation learning with the practical costs of storing embeddings and propagating information through interaction graphs. My broader methodological interests include storage-efficient architectures and computationally efficient approaches to scalable recommendation.

## Large Language Models and Adaptive Inference

Large language models offer ways to use information beyond observed interactions, including when a new user has little or no interaction history. Their computational requirements also motivate a closer examination of how much model computation a recommender system needs.

My [RecSys 2025 industry-track work]({{ '/publications/#cold-start-recsys' | relative_url }}) studies LLM-based in-context learning for user cold-start recommendation. [FLEXRec]({{ '/publications/#flexrec' | relative_url }}) explores compact LLM-based recommender systems and the use of representations and predictions across transformer layers. Together, these projects motivate my interest in adaptive inference, dynamic model computation, and multi-layer representation learning and fusion.

## Responsible and Inclusive AI

Predictive performance alone does not capture whether a model treats different groups fairly or meets different users' needs. I am interested in how learning methods can address bias and support more inclusive personalization.

My published [GetFair research]({{ '/publications/#getfair' | relative_url }}) examines generalizable fairness in hate speech detection, connecting algorithmic fairness and bias mitigation with natural language processing. Accessibility-aware recommender systems are a prospective direction associated with my Research Officer appointment. This work will involve developing benchmark datasets and recommender system methodologies for accessibility-aware services; it is an upcoming research agenda rather than a completed research outcome.

Across these directions, I aim to connect efficient computation, flexible use of information, and attention to the people served by machine learning systems.
