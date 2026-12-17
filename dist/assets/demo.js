(() => {
  const chapters = [
    {
      id: "homepage",
      name: "Homepage",
      route: "/",
      eyebrow: "HOMEPAGE",
      title: "Services and contact details",
      caption: "The homepage lists Qaaf’s services, office location, opening hours and contact options.",
      benefit: "Check the service list, then call, send a WhatsApp message or request a quote.",
      instruction: "Review the main heading and WhatsApp link.",
      steps: [
        { target: "main h1", title: "What Qaaf does", text: "The heading names the service and location.", instruction: "Read the heading and short description." },
        { target: ".header-cta", title: "WhatsApp contact", text: "Use the header link to message Qaaf.", instruction: "Find the WhatsApp link." },
        { target: "#services", title: "Service list", text: "The homepage lists the services Qaaf handles.", instruction: "Review the services below the heading." }
      ]
    },
    {
      id: "services",
      name: "Services",
      route: "/services.html",
      eyebrow: "SERVICE LIST",
      title: "Visa, Emirates ID, labour and more",
      caption: "The services page lists what Qaaf handles and links to details for each service.",
      benefit: "Each service page explains its scope and the documents to bring.",
      instruction: "Open a service page.",
      steps: [
        { target: "main h1", title: "Service overview", text: "The page introduces the service list.", instruction: "Read the heading and introduction." },
        { target: ".service-card", title: "Service details", text: "Each card links to information about a service.", instruction: "Look at the visa and Emirates ID options." },
        { target: "a[href*='business-setup'], a[href*='visa-emirates-id']", title: "Open a service page", text: "Select a link to read the full service details.", instruction: "Choose a service link." }
      ]
    },
    {
      id: "checklist",
      name: "Document checklist",
      route: "/services.html#checklist",
      eyebrow: "DOCUMENT CHECKLIST",
      title: "Check which documents you have",
      caption: "Choose a service and mark the documents you already have. Copy the list or open it in WhatsApp.",
      benefit: "Use the list to prepare before contacting the office.",
      instruction: "Choose a service, then select documents.",
      steps: [
        { target: "#checklist", title: "Document checklist", text: "Find the checklist on the services page.", instruction: "Go to the checklist section." },
        { target: "#checklist-service", title: "Choose a service", text: "The list changes to match the service.", instruction: "Select a family or dependent visa.", action: "select-checklist-service" },
        { target: "#checklist-form input[name='doc']", title: "Mark documents", text: "Select the documents you already have.", instruction: "Mark a few items in the list.", action: "select-checklist-items" },
        { target: "[data-checklist-copy]", title: "Copy or send the list", text: "Copy the checklist or open a WhatsApp message.", instruction: "Use Copy Checklist to test the control." }
      ]
    },
    {
      id: "contact",
      name: "Contact Qaaf",
      route: "/contact.html",
      eyebrow: "CONTACT",
      title: "Office details and quote request",
      caption: "The contact page shows the office location, opening hours, phone number and quote form.",
      benefit: "Call Qaaf or send a quote request on WhatsApp.",
      instruction: "Review the contact details without entering personal information.",
      steps: [
        { target: "main h1", title: "Contact information", text: "The page lists ways to contact Qaaf.", instruction: "Read the heading and contact details." },
        { target: "#quote-form input[name='name']", title: "Quote form", text: "Enter a name to begin a quote request.", instruction: "Do not enter personal information." },
        { target: "#quote-form button[type='submit']", title: "WhatsApp quote request", text: "Submitting the form prepares a message for WhatsApp.", instruction: "Do not send an enquiry during this tour." }
      ]
    },
    {
      id: "ai",
      name: "Qaaf AI",
      route: "/",
      eyebrow: "ASK A QUESTION",
      title: "Questions about UAE paperwork",
      caption: "Qaaf AI can answer general questions about documents and services.",
      benefit: "Ask a general question without leaving the website.",
      instruction: "Open the assistant and ask a general question.",
      steps: [
        { target: ".assistant-launcher", title: "Open Qaaf AI", text: "Select the assistant button to open the question panel.", instruction: "Open the assistant.", action: "open-assistant" },
        { target: "#assistant-panel", title: "Question panel", text: "Use the panel to ask about a service or document.", instruction: "Responses depend on the AI service being available." },
        { target: "#assistant-question", title: "Ask a general question", text: "For example, ask about renewing an Emirates ID.", instruction: "Do not share passport or personal details." }
      ]
    },
    {
      id: "language",
      name: "English & Arabic",
      route: "/ar/",
      eyebrow: "LANGUAGE",
      title: "The Arabic website",
      caption: "The Arabic version uses right-to-left text and navigation.",
      benefit: "Switch between the English and Arabic pages.",
      instruction: "Switch between English and Arabic using the real language control.",
      steps: [
        { target: "html", title: "Right-to-left layout", text: "The Arabic page sets the document language and text direction.", instruction: "Look at the navigation and page alignment." },
        { target: "main h1", title: "Arabic page content", text: "The heading and page text are in Arabic.", instruction: "Read the heading and supporting text." },
        { target: ".lang-switch", title: "Switch to English", text: "Use the language control to open the English page.", instruction: "Select the language control." }
      ]
    },
    {
      id: "mobile",
      name: "On a phone",
      route: "/services.html#checklist",
      eyebrow: "MOBILE LAYOUT",
      title: "Using the site on a phone",
      caption: "The page adjusts its navigation and content for a narrow screen.",
      benefit: "Open the menu and use the document checklist on a phone.",
      instruction: "Inspect navigation and the document checklist.",
      mobile: true,
      steps: [
        { target: ".nav-toggle", title: "Navigation menu", text: "Open the menu to find the site links.", instruction: "Open the menu." },
        { target: "main h1", title: "Page heading", text: "The heading and body text fit the phone screen.", instruction: "Scroll down the page." },
        { target: "#checklist", title: "Document checklist", text: "The checklist is available on the phone layout.", instruction: "Try the checklist controls." }
      ]
    }
  ];

  const frame = document.getElementById("demoFrame");
  const browser = document.getElementById("demoBrowser");
  const stage = document.getElementById("demoStage");
  const intro = document.getElementById("demoIntroduction");
  const address = document.getElementById("demoAddress");
  const eyebrow = document.getElementById("demoEyebrow");
  const panelEyebrow = document.getElementById("demoEyebrowPanel");
  const title = document.getElementById("demoTitle");
  const guideTitle = document.getElementById("demoGuideTitle");
  const caption = document.getElementById("demoCaption");
  const benefit = document.getElementById("demoBenefit");
  const instruction = document.getElementById("demoInstruction");
  const guideStep = document.getElementById("guideStep");
  const previous = document.getElementById("demoPrevious");
  const next = document.getElementById("demoNext");
  const refresh = document.getElementById("demoRefresh");
  const loading = document.getElementById("demoLoading");
  const railCount = document.getElementById("railCount");
  const railProgress = document.getElementById("railProgress");
  const spotlight = document.getElementById("demoSpotlight");
  const hotspots = document.getElementById("demoHotspots");
  const guide = document.getElementById("demoGuide");
  const completion = document.getElementById("demoCompletion");
  const shell = document.querySelector(".demo-shell");
  const status = document.getElementById("demoStatus");
  const stepButtons = Array.from(document.querySelectorAll(".demo-step"));
  let chapterIndex = 0;
  let stepIndex = 0;
  let mode = "guided";
  let presentationState = "intro";
  let paused = false;
  let loadingToken = 0;
  let pauseTimer = 0;
  let loadingTimer = 0;

  const sceneFromHash = () => {
    const match = /^#chapter=(\d)$/.exec(location.hash);
    if (!match) return null;
    const value = Number(match[1]) - 1;
    return value >= 0 && value < chapters.length ? value : null;
  };

  const closeIntro = () => {
    intro.classList.add("is-hidden");
    document.body.classList.remove("intro-open");
    presentationState = "guided";
    mode = "guided";
    shell.classList.remove("mode-immersive", "mode-explore");
    shell.classList.add("mode-guided");
    completion.hidden = true;
    guide.hidden = false;
    stage.focus();
    scheduleAutoAdvance();
  };

  const scheduleAutoAdvance = () => {
    window.clearTimeout(pauseTimer);
    if (paused || mode !== "guided") return;
    pauseTimer = window.setTimeout(() => {
      if (mode === "guided" && !paused) advanceStep();
    }, 16000);
  };

  document.getElementById("startGuided")?.addEventListener("click", closeIntro);
  document.getElementById("skipIntroduction")?.addEventListener("click", closeIntro);
  document.getElementById("demoExploreTop")?.addEventListener("click", () => setMode("explore"));
  document.getElementById("exploreAgain")?.addEventListener("click", () => setMode("explore"));
  document.getElementById("restartDemo")?.addEventListener("click", () => {
    completion.hidden = true;
    presentationState = "guided";
    mode = "guided";
    guide.hidden = false;
    hideSpotlight();
    showChapter(0);
  });

  const updateConnectionStatus = () => {
    if (!status) return;
    const online = navigator.onLine;
    status.querySelector("span")?.classList.toggle("is-offline", !online);
    const label = status.querySelector("b");
    if (label) label.textContent = online ? "Live website" : "Offline preview";
  };
  window.addEventListener("online", updateConnectionStatus);
  window.addEventListener("offline", updateConnectionStatus);
  updateConnectionStatus();

  const setMode = (nextMode) => {
    mode = nextMode;
    presentationState =
      nextMode === "explore"
        ? "explore"
        : nextMode === "immersive"
          ? "immersive"
          : "guided";
    if (mode !== "guided") hideSpotlight();
    completion.hidden = true;
    if (mode === "explore") guide.hidden = true;
    else guide.hidden = false;
    shell.classList.remove("mode-guided", "mode-immersive", "mode-explore");
    shell.classList.add(`mode-${mode}`);
    document.querySelectorAll("[data-mode]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.mode === mode);
    });
    completion.hidden = mode !== "guided";
    scheduleAutoAdvance();
  };

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });

  const hideSpotlight = () => {
    spotlight.hidden = true;
    hotspots.innerHTML = "";
    guide.classList.remove("guide-left");
  };

  const performStepAction = (action) => {
    try {
      const doc = frame.contentDocument;
      if (!doc) return;
      if (action === "select-checklist-service") {
        const select = doc.querySelector("#checklist-service");
        if (select) {
          select.selectedIndex = 1;
          select.dispatchEvent(new doc.defaultView.Event("change", { bubbles: true }));
        }
      }
      if (action === "select-checklist-items") {
        doc.querySelectorAll("#checklist-form input[name='doc']").forEach((box, index) => {
          if (index < 2) {
            box.checked = true;
            box.dispatchEvent(new doc.defaultView.Event("change", { bubbles: true }));
          }
        });
      }
      if (action === "open-assistant") {
        doc.querySelector(".assistant-launcher")?.click();
      }
    } catch (error) {
      // Cross-origin or unavailable target: keep the presentation usable.
    }
  };

  const resolveSpotlight = (selector, action, shouldScroll = true) => {
    hideSpotlight();
    if (mode === "explore") return;
    try {
      const doc = frame.contentDocument;
      let target = doc?.querySelector(selector);
      if (!target || selector === "#checklist") {
        target =
          doc?.querySelector("#checklist-service") ||
          doc?.querySelector("#checklist") ||
          doc?.querySelector("main h1");
      }
      if (!target) {
        loading.hidden = true;
        frame.setAttribute("aria-busy", "false");
        stage.setAttribute("aria-busy", "false");
        return;
      }
      if (shouldScroll) {
        target.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
      }
      window.setTimeout(() => {
        const frameRect = frame.getBoundingClientRect();
        const browserRect = browser.getBoundingClientRect();
        const rect = target.getBoundingClientRect();
        if (rect.width < 2 || rect.height < 2) {
          hideSpotlight();
          loading.hidden = true;
          frame.setAttribute("aria-busy", "false");
          stage.setAttribute("aria-busy", "false");
          return;
        }
        const iframeOffsetX = frameRect.left - browserRect.left;
        const iframeOffsetY = frameRect.top - browserRect.top;
        const left = Math.max(0, iframeOffsetX + rect.left - 5);
        const top = Math.max(34, iframeOffsetY + rect.top - 5);
        const maxWidth = Math.max(40, browserRect.width - left - 8);
        const maxHeight = Math.max(24, browserRect.height - top - 8);
        const width = Math.min(Math.max(rect.width + 10, 28), maxWidth);
        const height = Math.min(Math.max(rect.height + 10, 28), maxHeight);
        spotlight.style.left = `${left}px`;
        spotlight.style.top = `${top}px`;
        spotlight.style.width = `${width}px`;
        spotlight.style.height = `${height}px`;
        spotlight.hidden = false;
        loading.hidden = true;
        if (action) performStepAction(action);

        const guideRect = guide.getBoundingClientRect();
        const targetRight = frameRect.left + rect.right;
        const targetBottom = frameRect.top + rect.bottom;
        if (
          targetRight > guideRect.left &&
          targetBottom > guideRect.top &&
          targetRight > frameRect.left + frameRect.width * 0.55
        ) {
          guide.classList.add("guide-left");
        } else {
          guide.classList.remove("guide-left");
        }

        const button = document.createElement("button");
        button.type = "button";
        button.className = "demo-hotspot";
        button.textContent = "+";
        button.setAttribute("aria-label", "Start this guided feature");
        button.style.left = `${Math.min(left + width - 16, browserRect.width - 36)}px`;
        button.style.top = `${Math.max(18, top - 34 - 16)}px`;
        button.addEventListener("click", () => setMode("guided"));
        hotspots.appendChild(button);
      }, 480);
    } catch (error) {
      hideSpotlight();
    }
  };

  const updateGuide = () => {
    const chapter = chapters[chapterIndex];
    const step = chapter.steps[stepIndex];
    eyebrow.textContent = chapter.eyebrow;
    panelEyebrow.textContent = chapter.eyebrow;
    title.textContent = chapter.name;
    guideTitle.textContent = step.title;
    caption.textContent = step.text;
    benefit.textContent = chapter.benefit;
    instruction.textContent = step.instruction;
    guideStep.textContent = String(stepIndex + 1).padStart(2, "0");
    railCount.textContent = `${String(chapterIndex + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;
    railProgress.style.width = `${((chapterIndex + 1) / chapters.length) * 100}%`;
    previous.disabled = chapterIndex === 0 && stepIndex === 0;
    next.textContent = chapterIndex === chapters.length - 1 && stepIndex === chapter.steps.length - 1 ? "Finish tour" : "Next";
  };

  const showChapter = (index, updateHistory = true) => {
    chapterIndex = Math.max(0, Math.min(chapters.length - 1, index));
    stepIndex = 0;
    const chapter = chapters[chapterIndex];
    completion.hidden = true;
    guide.hidden = mode === "explore";
    hideSpotlight();
    presentationState =
      mode === "explore"
        ? "explore"
        : mode === "immersive"
          ? "immersive"
          : "transitioning";

    stepButtons.forEach((button, buttonIndex) => {
      const active = buttonIndex === chapterIndex;
      button.classList.toggle("is-active", active);
      button.classList.toggle("is-complete", buttonIndex < chapterIndex);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
      if (active) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });

    browser.classList.toggle("is-mobile", Boolean(chapter.mobile));
    address.textContent = chapter.route.startsWith("/ar") ? "qaafdocuments.vercel.app/ar" : `qaafdocuments.vercel.app${chapter.route}`;
    document.title = `${chapter.name} — Qaaf Website Tour`;
    stage.setAttribute("aria-labelledby", `demoTab${chapterIndex} demoTitle`);
    updateGuide();

    loadingToken += 1;
    loading.textContent = "Loading live website…";
    loading.hidden = false;
    stage.setAttribute("aria-busy", "true");
    frame.setAttribute("aria-busy", "true");
    frame.dataset.navigationId = String(loadingToken);
    window.clearTimeout(loadingTimer);
    loadingTimer = window.setTimeout(() => {
      if (frame.dataset.navigationId === String(loadingToken) && presentationState !== "explore") {
        loading.textContent = "Live preview unavailable";
        loading.hidden = false;
        stage.setAttribute("aria-busy", "false");
        frame.setAttribute("aria-busy", "false");
      }
    }, 9000);
    frame.src = chapter.route;
    if (updateHistory) {
      const hash = `#chapter=${chapterIndex + 1}`;
      if (location.hash !== hash) history.pushState({ chapter: chapterIndex }, "", hash);
    }
    if (intro.classList.contains("is-hidden")) scheduleAutoAdvance();
  };

  const advanceStep = () => {
    window.clearTimeout(pauseTimer);
    if (mode === "explore") setMode("guided");
    if (presentationState === "complete") return;
    const chapter = chapters[chapterIndex];
    if (stepIndex < chapter.steps.length - 1) {
      stepIndex += 1;
      updateGuide();
      resolveSpotlight(chapter.steps[stepIndex].target, chapter.steps[stepIndex].action);
      scheduleAutoAdvance();
      return;
    }
    if (chapterIndex < chapters.length - 1) {
      showChapter(chapterIndex + 1);
      scheduleAutoAdvance();
      return;
    }
    presentationState = "complete";
    completion.hidden = false;
    guide.hidden = true;
    hideSpotlight();
    window.clearTimeout(pauseTimer);
  };

  const previousStep = () => {
    window.clearTimeout(pauseTimer);
    if (mode === "explore") setMode("guided");
    if (stepIndex > 0) {
      stepIndex -= 1;
      updateGuide();
      resolveSpotlight(chapters[chapterIndex].steps[stepIndex].target);
      scheduleAutoAdvance();
      return;
    }
    if (chapterIndex > 0) {
      showChapter(chapterIndex - 1);
      scheduleAutoAdvance();
    }
  };

  stepButtons.forEach((button) => button.addEventListener("click", () => showChapter(Number(button.dataset.chapter))));
  previous.addEventListener("click", previousStep);
  next.addEventListener("click", advanceStep);
  document.getElementById("demoPause")?.addEventListener("click", (event) => {
    paused = !paused;
    event.currentTarget.textContent = paused ? "Resume" : "Pause";
    if (paused) window.clearTimeout(pauseTimer);
    else scheduleAutoAdvance();
  });

  refresh.addEventListener("click", () => {
    loading.hidden = false;
    loadingToken += 1;
    frame.dataset.navigationId = String(loadingToken);
    loading.textContent = "Loading live website…";
    frame.setAttribute("aria-busy", "true");
    stage.setAttribute("aria-busy", "true");
    window.clearTimeout(loadingTimer);
    loadingTimer = window.setTimeout(() => {
      loading.textContent = "Live preview unavailable";
      loading.hidden = false;
      frame.setAttribute("aria-busy", "false");
      stage.setAttribute("aria-busy", "false");
    }, 9000);
    frame.src = chapters[chapterIndex].route;
  });

  frame.addEventListener("load", () => {
    window.clearTimeout(loadingTimer);
    const chapter = chapters[chapterIndex];
    let matchesChapter = false;
    try {
      const loc = frame.contentWindow.location;
      const target = chapter.route.split("#")[0];
      matchesChapter =
        loc.pathname === target ||
        (target === "/ar/" && loc.pathname.startsWith("/ar"));
    } catch (error) {
      matchesChapter = false;
    }
    if (!matchesChapter) return;
    loadingToken += 1;
    loading.hidden = true;
    frame.setAttribute("aria-busy", "false");
    stage.setAttribute("aria-busy", "false");
    presentationState =
      mode === "explore"
        ? "explore"
        : mode === "immersive"
          ? "immersive"
          : "guided";
    if (chapter.id === "checklist" || chapter.id === "mobile") {
      try {
        const doc = frame.contentDocument;
        const select = doc?.querySelector("#checklist-service");
        if (select) {
          select.selectedIndex = 0;
          select.dispatchEvent(new doc.defaultView.Event("change", { bubbles: true }));
        }
        doc?.querySelectorAll("#checklist-form input[name='doc']").forEach((box) => {
          box.checked = false;
          box.dispatchEvent(new doc.defaultView.Event("change", { bubbles: true }));
        });
      } catch (error) {
        // The page remains usable even if its checklist controls change.
      }
    }
    try {
      frame.contentWindow.removeEventListener("scroll", frame.__qaafScrollHandler);
      frame.__qaafScrollHandler = () => {
        window.clearTimeout(geometryTimer);
        geometryTimer = window.setTimeout(() => {
          if (presentationState !== "explore" && presentationState !== "complete") {
            resolveSpotlight(
              chapter.steps[stepIndex]?.target,
              chapter.steps[stepIndex]?.action,
              false,
            );
          }
        }, 120);
      };
      frame.contentWindow.addEventListener("scroll", frame.__qaafScrollHandler, { passive: true });
    } catch (error) {
      // The fallback remains usable when the iframe is cross-origin.
    }
    if (!chapter.steps[stepIndex]) return;
    const selector = chapter.steps[stepIndex].target;
    window.setTimeout(() => resolveSpotlight(selector, chapter.steps[stepIndex].action), 260);
  });

  frame.addEventListener("error", () => {
    loadingToken += 1;
    loading.textContent = "Live preview unavailable";
    loading.hidden = false;
    frame.setAttribute("aria-busy", "false");
    stage.setAttribute("aria-busy", "false");
  });

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
    if (event.key === "ArrowRight") advanceStep();
    if (event.key === "ArrowLeft") previousStep();
    if (event.key === "Home") showChapter(0);
    if (event.key === "End") showChapter(chapters.length - 1);
    if (event.key === "Escape") {
      if (!intro.classList.contains("is-hidden")) closeIntro();
      else if (mode !== "guided") setMode("guided");
      else document.querySelector(".demo-back")?.click();
    }
  });

  let touchStartX = 0;
  let touchStartY = 0;
  document.addEventListener("touchstart", (event) => {
    if (event.changedTouches.length !== 1) return;
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });
  document.addEventListener("touchend", (event) => {
    if (event.changedTouches.length !== 1) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    const deltaY = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(deltaX) < 60 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
    if (deltaX < 0) advanceStep();
    else previousStep();
  }, { passive: true });

  let geometryTimer = 0;
  window.addEventListener("resize", () => {
    hideSpotlight();
    window.clearTimeout(geometryTimer);
    geometryTimer = window.setTimeout(() => {
      if (presentationState !== "explore" && presentationState !== "complete") {
        const chapter = chapters[chapterIndex];
        resolveSpotlight(chapter.steps[stepIndex]?.target, chapter.steps[stepIndex]?.action, false);
      }
    }, 220);
  });
  window.addEventListener("popstate", () => {
    const chapter = sceneFromHash();
    if (chapter !== null && chapter !== chapterIndex) showChapter(chapter, false);
  });

  const initialChapter = sceneFromHash() ?? 0;
  showChapter(initialChapter, false);
  if (!location.hash || sceneFromHash() === null) {
    history.replaceState({ chapter: initialChapter }, "", `#chapter=${initialChapter + 1}`);
  }
})();
