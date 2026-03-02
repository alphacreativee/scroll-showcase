document.addEventListener("DOMContentLoaded", () => {
  const settings = {
    trigger: document.querySelector(".motion-showcase"),
    containers: document.querySelectorAll(".motion-block"),
    lerp: 0.05,
  };
  const lenis = new Lenis({
    lerp: settings.lerp,
    smoothWheel: true,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
  gsap.registerPlugin(ScrollTrigger);

  const motionManifesto = document.querySelectorAll(
    ".motion-manifesto-line > h1",
  );
  const tlMain = gsap.timeline({
    scrollTrigger: {
      trigger: settings.trigger,
      start: "top top",
      end: "+=8000 bottom",
      scrub: 1,
      pin: true,
    },
  });

  gsap.set(motionManifesto, { yPercent: 100 });
  settings.containers.forEach((element) => {
    const thubnails = element.querySelectorAll(".motion-previews");
    const medias = element.querySelectorAll(".motion-stage");
    const heading = {
      title: element.querySelectorAll("h2"),
      roles: element.querySelectorAll(" .motion-tags > span"),
    };
    gsap.set(thubnails, { yPercent: 100 });
    gsap.set(medias, {
      clipPath: "inset(0 0 0 0)",
    });
    gsap.set(heading.title, { yPercent: 0 });
    gsap.set(heading.roles, { yPercent: 0 });

    tlMain
      .to(thubnails, {
        duration: 2,
        yPercent: -100,
      })
      .to(
        medias,
        {
          duration: 2,
          scale: 1.1,
        },
        "<-0.5",
      )
      .to(
        medias,
        {
          clipPath: "inset(0 0 100% 0%)",
        },
        ">-0.2",
      )
      .to(
        [heading.title, heading.roles],
        {
          yPercent: -100,
        },
        ">-0.7",
      );
  });
  tlMain.to(motionManifesto, {
    yPercent: 0,
  });
});
