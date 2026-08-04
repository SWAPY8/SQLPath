// JavaScript logic for SQL Notes Notebook

document.addEventListener("DOMContentLoaded", () => {
  const moduleNavList = document.getElementById("moduleNavList");
  const pagesWrapper = document.getElementById("pagesWrapper");
  const searchInput = document.getElementById("searchInput");
  const selfTestToggle = document.getElementById("selfTestToggle");
  const ruledLineToggle = document.getElementById("ruledLineToggle");
  const printBtn = document.getElementById("printBtn");
  const studyModeBtn = document.getElementById("studyModeBtn");
  const spiralBinder = document.getElementById("spiralBinder");

  let activeTopicId = null;

  // Initialize spiral rings for desktop simulation
  function renderSpiralBinder() {
    spiralBinder.innerHTML = "";
    // Calculate total height of the container
    const containerHeight = document.getElementById("notebookContainer").offsetHeight;
    const ringSpacing = 35; // px
    const totalRings = Math.floor(containerHeight / ringSpacing) - 2;
    
    for (let i = 0; i < totalRings; i++) {
      const ring = document.createElement("div");
      ring.className = "spiral-ring";
      spiralBinder.appendChild(ring);
    }
  }

  // Generate SVG doodle based on topic content
  function getDoodleMarkup(topicId) {
    if (topicId.includes("database")) {
      // Database cylinder
      return `
        <svg viewBox="0 0 100 100" class="doodle-svg">
          <ellipse cx="50" cy="25" rx="30" ry="10" stroke="var(--pen-blue)" stroke-width="2.5" fill="none" />
          <path d="M20,25 L20,50 A30,10 0 0,0 80,50 L80,25" stroke="var(--pen-blue)" stroke-width="2.5" fill="none" />
          <path d="M20,50 L20,75 A30,10 0 0,0 80,75 L80,50" stroke="var(--pen-blue)" stroke-width="2.5" fill="none" />
          <path d="M25,25 L25,70 M35,28 L35,73 M75,25 L75,70" stroke="var(--pen-blue)" stroke-width="1.2" opacity="0.3" stroke-dasharray="2 3" />
        </svg>
      `;
    } else if (topicId.includes("key")) {
      // Golden / Red Key
      return `
        <svg viewBox="0 0 100 100" class="doodle-svg" style="stroke: var(--pen-red);">
          <circle cx="35" cy="50" r="15" stroke="var(--pen-red)" stroke-width="2.5" fill="none" />
          <path d="M50,50 L85,50 L85,65 L78,65 L78,50 L70,50 L70,65 L63,65 L63,50" stroke="var(--pen-red)" stroke-width="2.5" fill="none" />
          <circle cx="35" cy="50" r="5" fill="none" stroke="var(--pen-red)" stroke-width="1.5" />
        </svg>
      `;
    } else if (topicId.includes("table") || topicId.includes("row") || topicId.includes("column")) {
      // Table grid
      return `
        <svg viewBox="0 0 100 100" class="doodle-svg" style="stroke: var(--pen-green);">
          <rect x="15" y="15" width="70" height="70" rx="4" stroke="var(--pen-green)" stroke-width="2.5" fill="none" />
          <line x1="15" y1="38" x2="85" y2="38" stroke="var(--pen-green)" stroke-width="2" />
          <line x1="15" y1="62" x2="85" y2="62" stroke="var(--pen-green)" stroke-width="2" />
          <line x1="45" y1="15" x2="45" y2="85" stroke="var(--pen-green)" stroke-width="2" />
        </svg>
      `;
    } else if (topicId.includes("revision") || topicId.includes("cheat")) {
      // Achievement Star
      return `
        <svg viewBox="0 0 100 100" class="doodle-svg" style="stroke: var(--pen-red);">
          <path d="M50,15 L62,38 L88,40 L68,58 L74,84 L50,70 L26,84 L32,58 L12,40 L38,38 Z" stroke="var(--pen-red)" stroke-width="2.5" fill="none" />
        </svg>
      `;
    } else {
      // Standard lightbulb idea
      return `
        <svg viewBox="0 0 100 100" class="doodle-svg" style="stroke: var(--pen-orange);">
          <path d="M35,60 C30,50 30,35 45,25 C58,15 70,28 65,45 C62,55 58,60 58,65 L42,65 C42,60 38,55 35,60 Z" stroke="var(--pen-orange)" stroke-width="2.2" fill="none" />
          <line x1="44" y1="70" x2="56" y2="70" stroke="var(--pen-orange)" stroke-width="2.2" />
          <line x1="46" y1="74" x2="54" y2="74" stroke="var(--pen-orange)" stroke-width="2.2" />
          <line x1="50" y1="14" x2="50" y2="5" stroke="var(--pen-orange)" stroke-width="1.8" />
          <line x1="25" y1="25" x2="18" y2="18" stroke="var(--pen-orange)" stroke-width="1.8" />
          <line x1="75" y1="25" x2="82" y2="18" stroke="var(--pen-orange)" stroke-width="1.8" />
        </svg>
      `;
    }
  }

  // Populate table data markup helper
  function getTableMarkup(output) {
    if (!output || !output.headers || output.headers.length === 0) return "";
    
    let tableHtml = `<table class="hand-drawn-table"><thead><tr>`;
    output.headers.forEach(h => {
      tableHtml += `<th>${h}</th>`;
    });
    tableHtml += `</tr></thead><tbody>`;
    output.rows.forEach(row => {
      tableHtml += `<tr>`;
      row.forEach(cell => {
        tableHtml += `<td>${cell}</td>`;
      });
      tableHtml += `</tr>`;
    });
    tableHtml += `</tbody></table>`;
    return tableHtml;
  }

  // Build the notebook HTML pages dynamically
  function buildNotebook(filterKeyword = "") {
    pagesWrapper.innerHTML = "";
    let globalPageCounter = 1;

    sqlModules.forEach(module => {
      // Filter topics if search input contains keyword
      const matchedTopics = module.topics.filter(topic => {
        if (!filterKeyword) return true;
        const kw = filterKeyword.toLowerCase();
        return (
          topic.title.toLowerCase().includes(kw) ||
          topic.definition.toLowerCase().includes(kw) ||
          topic.whyUse.toLowerCase().includes(kw) ||
          topic.quickRevision.toLowerCase().includes(kw)
        );
      });

      if (matchedTopics.length === 0) return;

      matchedTopics.forEach(topic => {
        // Create an A4 page container
        const pageDiv = document.createElement("div");
        pageDiv.className = "notebook-page";
        pageDiv.id = `page-${topic.id}`;
        
        // Add ruled lines conditional class
        if (!ruledLineToggle.checked) {
          pageDiv.style.backgroundImage = "none";
          pageDiv.style.backgroundColor = "#ffffff";
        }

        // Questions render
        let questionsHtml = "";
        topic.questions.forEach((q, idx) => {
          questionsHtml += `
            <div style="margin-top: 10px;">
              <p class="ink-red" style="font-weight: bold;">⭐ Q${idx + 1}: ${q.q}</p>
              <p class="ink-black self-test-ans" style="padding-left: 15px;">Ans: ${q.a}</p>
            </div>
          `;
        });

        pageDiv.innerHTML = `
          <!-- Page Header -->
          <div class="page-header-meta">
            <span>${module.title.toUpperCase()}</span>
            <span>DATE: 25-JUL-26</span>
          </div>
          <div class="page-header-line"></div>
          
          <!-- Doodle illustration -->
          <div class="doodle-container no-print">
            ${getDoodleMarkup(topic.id)}
          </div>
          
          <!-- Content Body -->
          <h1 class="topic-title">${topic.title}</h1>
          
          <p class="ink-purple" style="font-size: 19px; font-weight: bold; margin-bottom: 8px;">
            🟣 Definition: <span style="font-family: var(--font-body); font-weight: normal; font-size: 17px; color: var(--pen-black);">${topic.definition}</span>
          </p>
          
          <p class="ink-black" style="margin-bottom: 12px;">
            <strong>Why it's used:</strong> ${topic.whyUse}
          </p>
          
          <div class="sketch-box">${topic.syntax}</div>
          
          <span class="section-label ink-green">🟢 Example Code:</span>
          <div class="code-example">${topic.example}</div>
          
          ${topic.output ? `<span class="section-label ink-black">📊 Query Output:</span>` : ''}
          ${getTableMarkup(topic.output)}

          <div class="sticky-note">
            <span class="sticky-note-title">💡 Memory Trick:</span>
            ${topic.memoryTrick}
          </div>
          
          <div style="margin: 15px 0;">
            <p class="ink-red" style="font-weight: bold;">⚠️ Common Mistakes:</p>
            <p class="ink-black" style="padding-left: 10px;">${topic.commonMistakes}</p>
          </div>
          
          <div class="revision-box">
            <div class="revision-box-title">⚡ Quick Placement Recall</div>
            <p class="ink-orange" style="font-family: var(--font-notes); font-size: 19px; line-height: 22px;">
              ${topic.quickRevision}
            </p>
          </div>

          <div style="margin-top: 15px; border-top: 1px dotted var(--pen-black); padding-top: 10px;">
            <span class="section-label ink-red">⭐ Placement Interview Qs:</span>
            ${questionsHtml}
          </div>

          <div class="page-footer-meta">
            <span>Page No. ${globalPageCounter++}</span>
          </div>
        `;

        pagesWrapper.appendChild(pageDiv);
      });
    });

    // Apply self-test states after building
    applySelfTestMode();

    // Trigger ring adjustments
    setTimeout(renderSpiralBinder, 100);
  }

  // Build the Sidebar index tree
  function buildSidebarTree() {
    moduleNavList.innerHTML = "";

    sqlModules.forEach(module => {
      const moduleItem = document.createElement("li");
      moduleItem.className = "module-item";

      const header = document.createElement("div");
      header.className = "module-header";
      header.innerHTML = `<span>${module.title}</span> <span class="arrow">▶</span>`;
      
      const topicList = document.createElement("ul");
      topicList.className = "topic-list";

      module.topics.forEach(topic => {
        const topicItem = document.createElement("li");
        topicItem.className = "topic-item";
        topicItem.textContent = topic.title;
        topicItem.dataset.id = topic.id;

        topicItem.addEventListener("click", (e) => {
          e.stopPropagation();
          // Highlight active nav
          document.querySelectorAll(".topic-item").forEach(el => el.classList.remove("active"));
          topicItem.classList.add("active");
          
          // Scroll to target A4 page
          const targetPage = document.getElementById(`page-${topic.id}`);
          if (targetPage) {
            targetPage.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });

        topicList.appendChild(topicItem);
      });

      header.addEventListener("click", () => {
        const isOpen = topicList.classList.contains("active");
        
        // Close others
        document.querySelectorAll(".topic-list").forEach(el => el.classList.remove("active"));
        document.querySelectorAll(".module-header .arrow").forEach(el => el.textContent = "▶");

        if (!isOpen) {
          topicList.classList.add("active");
          header.querySelector(".arrow").textContent = "▼";
        }
      });

      moduleItem.appendChild(header);
      moduleItem.appendChild(topicList);
      moduleNavList.appendChild(moduleItem);
    });
  }

  // Handle Self-Test Blurs
  function applySelfTestMode() {
    const answers = document.querySelectorAll(".self-test-ans");
    answers.forEach(ans => {
      if (selfTestToggle.checked) {
        ans.classList.add("blur-text");
        ans.title = "Click to reveal answer";
      } else {
        ans.classList.remove("blur-text");
        ans.removeAttribute("title");
      }

      // Add click handler to toggle individual blurs
      ans.addEventListener("click", () => {
        if (selfTestToggle.checked) {
          ans.classList.toggle("blur-text");
        }
      });
    });
  }

  // Listeners
  searchInput.addEventListener("input", (e) => {
    buildNotebook(e.target.value);
  });

  selfTestToggle.addEventListener("change", () => {
    applySelfTestMode();
  });

  ruledLineToggle.addEventListener("change", () => {
    buildNotebook(searchInput.value);
  });

  printBtn.addEventListener("click", () => {
    window.print();
  });

  studyModeBtn.addEventListener("click", () => {
    selfTestToggle.checked = !selfTestToggle.checked;
    applySelfTestMode();
    studyModeBtn.textContent = selfTestToggle.checked ? "💡 Exit Study Session" : "💡 Start Study Session";
  });

  // Init Bootstraps
  buildSidebarTree();
  buildNotebook();
  
  // Re-render binder rings on resize
  window.addEventListener("resize", renderSpiralBinder);
});
