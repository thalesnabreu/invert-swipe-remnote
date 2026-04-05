async function onActivate(plugin) {
  console.log("Swipe Inversion (Horizontal Only) activated");

  const waitForQueue = () => {
    return new Promise((resolve) => {
      const interval = setInterval(() => {
        const el = document.querySelector(".rn-queue-container");
        if (el) {
          clearInterval(interval);
          resolve(el);
        }
      }, 300);
    });
  };

  const queue = await waitForQueue();

  let startX = 0;
  let startY = 0;
  let tracking = false;

  queue.addEventListener("touchstart", (e) => {
    if (!e.changedTouches?.length) return;
    startX = e.changedTouches[0].clientX;
    startY = e.changedTouches[0].clientY;
    tracking = true;
  }, { passive: true });

  queue.addEventListener("touchmove", (e) => {
    if (!tracking) return;

    const moveX = e.changedTouches[0].clientX - startX;
    const moveY = e.changedTouches[0].clientY - startY;

    if (Math.abs(moveX) > Math.abs(moveY)) {
      e.stopPropagation();
    }
  }, { passive: false });

  queue.addEventListener("touchend", (e) => {
    if (!tracking) return;
    tracking = false;

    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;

    const deltaX = endX - startX;
    const deltaY = endY - startY;

    if (Math.abs(deltaX) <= Math.abs(deltaY)) return;
    if (Math.abs(deltaX) < 40) return;

    if (deltaX > 0) {
      simulateForgot();
    } else {
      simulateRecalledWithEffort();
    }
  });

  function simulateRecalledWithEffort() {
    clickByText(["Recalled with effort", "Hard", "Effort"]);
  }

  function simulateForgot() {
    clickByText(["Forgot", "Again"]);
  }

  function clickByText(textOptions) {
    const buttons = document.querySelectorAll("button");

    for (let btn of buttons) {
      const text = btn.innerText || "";
      for (let option of textOptions) {
        if (text.toLowerCase().includes(option.toLowerCase())) {
          btn.click();
          return;
        }
      }
    }

    console.warn("No matching button found for:", textOptions);
  }
}

async function onDeactivate() {}

module.exports = {
  onActivate,
  onDeactivate,
};
