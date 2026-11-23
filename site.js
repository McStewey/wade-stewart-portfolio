document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main");
  const work = document.querySelector("#work");
  const aiSkills = document.querySelector("#ai-skills");

  if (main && work && aiSkills) {
    main.insertBefore(work, aiSkills);

    if (window.location.hash) {
      requestAnimationFrame(() => {
        document.querySelector(window.location.hash)?.scrollIntoView();
      });
    }
  }

  work?.querySelectorAll(".project").forEach((project, index) => {
    if (index >= 4) project.classList.add("compact-project");
  });

  const aiIntro = aiSkills?.querySelector(".section-heading > p");
  if (aiIntro) {
    aiIntro.textContent =
      "Hands-on applied AI work built on a career in systems and process improvement. I personally define the process, design the agent roles and tool connections, direct AI-assisted implementation, test behavior and review the results.";
  }

  const workHeading = work?.querySelector(".section-heading h2");
  if (workHeading) {
    workHeading.innerHTML = "Business Systems &amp; AI Workflows<br>I Designed and Implemented";
  }

  document.querySelectorAll(".finance-grid p").forEach((paragraph) => {
    paragraph.innerHTML = paragraph.innerHTML
      .replace("a previous capital group", "Level Capital")
      .replace("At a previous capital group", "At Level Capital");
  });
});
