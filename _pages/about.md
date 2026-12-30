---
title: "About"
permalink: /
description: "Jason Xurong Liang, Research Officer at the University of Queensland, researching efficient recommender systems, large language models, and adaptive inference."
show_title: false
redirect_from:
  - /about/
  - /about.html
---

<span class="anchor" id="about-me"></span>

Jason Xurong Liang is a **{{ site.data.profile.position }}** at the **{{ site.data.profile.institution }}**, with an appointment beginning {{ site.data.profile.appointment_start | date: "%B %-d, %Y" }}. His research focuses on efficient recommender systems, large language models, and adaptive inference.

He is completing a Ph.D. in Computer Science at the University of Queensland, with **completion expected in {{ site.data.profile.phd_expected_completion }}**. He is advised by {% for advisor in site.data.profile.advisors %}[{{ advisor.name }}]({{ advisor.url }}){% unless forloop.last %} and {% endunless %}{% endfor %}. He received his Bachelor of Computer Science with First-Class Honors from the University of Queensland in 2022 and previously worked as an Applied Scientist Intern at Amazon.

## Research interests

{% for interest in site.data.profile.research_interests %}
- {{ interest }}.
{% endfor %}

[Explore my research]({{ '/research/' | relative_url }}).

When he is not immersed in research 📖 or in front of a computer 👨‍💻, he enjoys traveling 🏖️, fishing 🎣, and watching movies 🍿.

<span class="anchor" id="-publications"></span>

## Selected publications

{% include publication-list.html selected=true %}

[View all publications]({{ '/publications/' | relative_url }}).

## Further information

<span class="anchor" id="-research--industry-experience"></span>
[Research and industry experience]({{ '/experience/' | relative_url }}).

<span class="anchor" id="-teaching"></span>
[Teaching and student mentoring]({{ '/teaching/' | relative_url }}).

<span class="anchor" id="-education"></span>
<span class="anchor" id="-awards"></span>
<span class="anchor" id="-scholarships"></span>
<span class="anchor" id="-skills"></span>
<span class="anchor" id="more-about-me"></span>
[Academic CV]({{ site.data.profile.academic_cv | relative_url }}), [education]({{ '/cv/#education' | relative_url }}), [awards]({{ '/cv/#awards' | relative_url }}), [scholarships]({{ '/cv/#scholarships' | relative_url }}), and [technical skills]({{ '/cv/#technical-skills' | relative_url }}).
