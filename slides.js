function updateAnimationSteps() {
  document.querySelectorAll("[data-anim]").forEach((section) => {
    const name = section.dataset.anim;
    const steps = section.querySelectorAll(".fragment.visible").length;
    section.classList.remove(
      "title-teaser", "dance-motivation", "baselines", "world-model",
      "jepa-rescue", "latent-jepa", "dataset", "inference", "music-jepa", "training-flow", "results", "comparison",
      "step-0", "step-1", "step-2", "step-3", "step-4", "step-5", "inference-zoomed"
    );
    section.classList.add(name);
    section.classList.toggle("inference-zoomed", Boolean(section.querySelector(".inference-zoom-trigger.visible")));
    for (let i = 0; i <= steps; i += 1) {
      section.classList.add(`step-${i}`);
    }
  });
}

function restartVisibleVideos() {
  document.querySelectorAll(".present video").forEach((video) => {
    video.play().catch(() => {});
  });
}

Reveal.initialize({
  hash: true,
  controls: true,
  progress: true,
  slideNumber: "c/t",
  showSlideNumber: "all",
  center: false,
  width: 1200,
  height: 750,
  margin: 0.005,
  minScale: 0.2,
  maxScale: 3.0,
  transition: "fade",
  backgroundTransition: "fade",
});

Reveal.on("ready", () => {
  updateAnimationSteps();
  restartVisibleVideos();
});
Reveal.on("slidechanged", () => {
  updateAnimationSteps();
  restartVisibleVideos();
});
Reveal.on("fragmentshown", updateAnimationSteps);
Reveal.on("fragmenthidden", updateAnimationSteps);
