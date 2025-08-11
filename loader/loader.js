document.write(`
  <style>
    html, body {
      background: white;
      margin: 0;
      padding: 0;
    }
    #page-transition {
      position: fixed;
      bottom: 0;
      left: 50%;
      width: 60px;
      height: 10px;
      background: white;
      border-radius: 50%;
      transform: translateX(-50%) translateY(0) scale(1);
      z-index: 10000;
      pointer-events: none;
      transition:
        bottom 1s ease-in-out,
        width 1s ease-in-out,
        height 1s ease-in-out,
        transform 1s ease-in-out;
      display: none;
    }
    #page-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0,0,0,0);
      pointer-events: none;
      z-index: 9999;
      transition: background 1s ease-in-out;
      display: none;
    }
  </style>
  <div id="page-transition"></div>
  <div id="page-overlay"></div>
`);

document.addEventListener("DOMContentLoaded", () => {
  const transitionEl = document.getElementById("page-transition");
  const overlayEl = document.getElementById("page-overlay");

  function animateExpand() {
    return new Promise((resolve) => {
      // Show transition elements
      transitionEl.style.display = "block";
      overlayEl.style.display = "block";

      // Reset styles
      transitionEl.style.transition = "none";
      transitionEl.style.bottom = "0";
      transitionEl.style.left = "50%";
      transitionEl.style.width = "10px";
      transitionEl.style.height = "10px";
      transitionEl.style.borderRadius = "50%";
      transitionEl.style.transform = "translateX(-50%) translateY(0) scale(1)";

      overlayEl.style.transition = "none";
      overlayEl.style.background = "rgba(0,0,0,0)";

      requestAnimationFrame(() => {
        transitionEl.style.transition = "bottom 1s ease-in-out, width 1s ease-in-out, height 1s ease-in-out, transform 1s ease-in-out";
        transitionEl.style.bottom = "50%";
        transitionEl.style.width = "100vw";
        transitionEl.style.height = "100vh";
        transitionEl.style.borderRadius = "0";
        transitionEl.style.transform = "translateX(-50%) translateY(50%) scale(1)";

        overlayEl.style.transition = "background 1s ease-in-out";
        overlayEl.style.background = "rgba(0,0,0,0.5)";
      });

      setTimeout(() => {
        resolve();
      }, 1000); // match transition duration
    });
  }

  function hideTransition() {
    // If you want to hide or reset after page load, call this
    transitionEl.style.display = "none";
    overlayEl.style.display = "none";
  }

  // Initialize Barba.js
  barba.init({
    transitions: [{
      name: 'expand-transition',
      async leave(data) {
        // Animate transition expanding fullscreen
        await animateExpand();

        // Tell Barba to remove old container after animation
        data.current.container.style.display = 'none';
      },
      async enter(data) {
        // New content is ready here

        // Per your request, do NOT collapse transition element.
        // So we keep the expanded circle and overlay visible.

        // You could optionally hide the transition after a delay or user action:
        // setTimeout(() => { hideTransition(); }, 1500);

        // Trigger any text animations here if you want
        const lines = document.querySelectorAll('.text-line');
        lines.forEach((line, i) => {
          line.style.animationDelay = `${i * 0.2}s`;
          line.classList.add('text-line');
        });
      },
      async once(data) {
        // Initial page load - trigger text animations
        const lines = document.querySelectorAll('.text-line');
        lines.forEach((line, i) => {
          line.style.animationDelay = `${i * 0.2}s`;
          line.classList.add('text-line');
        });
      }
    }]
  });
});
