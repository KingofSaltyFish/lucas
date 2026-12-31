---
layout: home

hero:
  name: '<span style="position:relative;top:-8px"><span style="color:#fff;-webkit-text-fill-color:currentColor;-webkit-text-stroke:1px #181818">Lucas</span> <span style="color:#c10d05;-webkit-text-fill-color:currentColor">Ma</span></span>'
  text: '<span class="portfolio-hero-title">Aspiring STEM Educator and Competitor</span>'
  actions:
    - theme: brand
      text: Explore Projects
      link: /projects/
    - theme: alt
      text: Experience
      link: /education
    - theme: alt
      text: Competitions
      link: /competitions

features:
  - icon: 💻
    title: Projects
    details: Sensor fusion research, browser games, and other experiments in code and physics.
    link: /projects/
    linkText: See all projects
  - icon: 📚
    title: Experience
    details: STEM outreach, peer tutoring, and hands-on engineering lessons.
    link: /education
    linkText: Explore teaching
  - icon: 🏅
    title: Competitions
    details: Math competition results and honours.
    link: /competitions
    linkText: View results
---

<div class="home-intro">

## About me

I’m Lucas Ma, a high school student who enjoys building things and helping others learn. I tutor math through Schoolhouse.world and started the Semiahmoo Engineering Club so students at my school could try engineering for themselves. Outside of STEM, I enjoy playing basketball, chess, and saxophone, and designing electronics.


<div class="about-photos">

![Lucas standing beside a mountain lake](./lucas-by-the-lake.jpg)

![Lucas standing in a hall beneath a pipe organ](./lucas-by-the-pipe-organ.jpg)

</div>

</div>

<style>
.VPHero .text:has(.portfolio-hero-title) {
  margin: 12px auto 0;
  text-align: center;
}

.about-photos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: clamp(12px, 4vw, 28px);
  margin: 28px 8px 12px;
}

.about-photos p {
  margin: 0;
  transform: rotate(-3deg);
}

.about-photos p + p {
  margin-top: clamp(14px, 4vw, 32px);
  transform: rotate(3deg);
}

.about-photos img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
  box-shadow: 0 8px 20px rgb(0 0 0 / 18%);
}

.about-photos p + p img {
  clip-path: inset(1% 0 0 round 6px);
}
</style>
