(() => {
  const $ = (id) => document.getElementById(id);

  function initCountdown() {
    const grid = $("countdown-grid");
    const banner = $("birthday-today-banner");
    const label = $("countdown-label");
    if (!grid || !banner || !label) return;

    const cfg = window.BIRTHDAY_CONFIG;
    const birthdayMonth = cfg?.dates?.birthdayMonth || 12;
    const birthdayDay = cfg?.dates?.birthdayDay || 28;

    if (cfg?.recipient?.nickname && $("today-nickname")) {
      $("today-nickname").textContent = cfg.recipient.nickname;
    }

    function updateCountdown() {
      const now = new Date();
      const isBirthdayToday =
        now.getMonth() + 1 === birthdayMonth && now.getDate() === birthdayDay;

      if (isBirthdayToday) {
        grid.classList.add("hidden");
        label.textContent = "Special Day Mode • 28 December 🎉";
        banner.classList.remove("hidden");
        return;
      }

      grid.classList.remove("hidden");
      banner.classList.add("hidden");

      let targetYear = now.getFullYear();
      const targetThisYear = new Date(
        targetYear,
        birthdayMonth - 1,
        birthdayDay,
        0,
        0,
        0
      );

      if (now > targetThisYear) {
        targetYear += 1;
      }

      const targetDate = new Date(
        targetYear,
        birthdayMonth - 1,
        birthdayDay,
        0,
        0,
        0
      );

      const diffMs = Math.max(0, targetDate - now);
      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const mins = Math.floor((totalSeconds % 3600) / 60);
      const secs = totalSeconds % 60;

      $("cd-days").textContent = String(days).padStart(2, "0");
      $("cd-hours").textContent = String(hours).padStart(2, "0");
      $("cd-mins").textContent = String(mins).padStart(2, "0");
      $("cd-secs").textContent = String(secs).padStart(2, "0");
      label.textContent = `Counting down to 28 December ${targetYear} ✨`;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCountdown);
  } else {
    initCountdown();
  }
})();
