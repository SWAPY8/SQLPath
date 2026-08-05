// app.js - Main Application Logic for SQL Placement Portal

document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const chaptersNavList = document.getElementById("chaptersNavList");
  const topicArticle = document.getElementById("topicArticle");
  const headerBreadcrumbs = document.getElementById("headerBreadcrumbs");
  const searchInput = document.getElementById("searchInput");
  const selfTestBtn = document.getElementById("selfTestBtn");
  const revisionModeBtn = document.getElementById("revisionModeBtn");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const mobileThemeToggle = document.getElementById("mobileThemeToggle");
  const mobileHamburgerBtn = document.getElementById("mobileHamburgerBtn");
  const mobileCloseBtn = document.getElementById("mobileCloseBtn");
  const sidebarMenu = document.getElementById("sidebarMenu");
  const tocList = document.getElementById("tocList");

  // State Variables
  let activeTopic = null;
  let isDarkMode = false;
  let isRevisionMode = false;
  let isSelfTestMode = false;

  // Initialize App
  function init() {
    setupTheme();
    buildNavigation();
    setupEventListeners();
    loadInitialTopic();
  }

  // --- THEME MANAGEMENT ---
  function setupTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setTheme(true);
    } else {
      setTheme(false);
    }
  }

  function setTheme(dark) {
    isDarkMode = dark;
    if (dark) {
      document.body.classList.add("dark-mode");
      document.body.classList.remove("light-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.add("light-mode");
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }

  function toggleTheme() {
    setTheme(!isDarkMode);
  }

  // --- EVENT LISTENERS ---
  function setupEventListeners() {
    themeToggleBtn.addEventListener("click", toggleTheme);
    mobileThemeToggle.addEventListener("click", toggleTheme);

    // Mobile menu triggers
    mobileHamburgerBtn.addEventListener("click", () => {
      sidebarMenu.classList.add("active");
    });

    mobileCloseBtn.addEventListener("click", () => {
      sidebarMenu.classList.remove("active");
    });

    // Revision Mode Toggle
    revisionModeBtn.addEventListener("click", () => {
      isRevisionMode = !isRevisionMode;
      revisionModeBtn.classList.toggle("active", isRevisionMode);
      document.body.classList.toggle("revision-active", isRevisionMode);
      renderTopic(activeTopic);
    });

    // Self-Test Mode Toggle
    selfTestBtn.addEventListener("click", () => {
      isSelfTestMode = !isSelfTestMode;
      selfTestBtn.classList.toggle("active", isSelfTestMode);
      document.body.classList.toggle("self-test-active", isSelfTestMode);
    });

    // Live search
    searchInput.addEventListener("input", (e) => {
      filterSidebar(e.target.value);
    });

    // Close menu on click outside on mobile
    document.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        if (!sidebarMenu.contains(e.target) && !mobileHamburgerBtn.contains(e.target) && sidebarMenu.classList.contains("active")) {
          sidebarMenu.classList.remove("active");
        }
      }
    });

    // Handle back/forward navigation
    window.addEventListener("hashchange", () => {
      const topicId = window.location.hash.substring(1);
      if (topicId) {
        navigateToTopic(topicId, false);
      }
    });
  }

  // --- NAVIGATION BUILDER ---
  function buildNavigation() {
    chaptersNavList.innerHTML = "";

    sqlModules.forEach(module => {
      const moduleLi = document.createElement("li");
      moduleLi.className = "module-item";

      const header = document.createElement("div");
      header.className = "module-header expanded"; // Expanded by default
      header.innerHTML = `<span>${module.title}</span> <span class="arrow">▶</span>`;

      const topicUl = document.createElement("ul");
      topicUl.className = "topic-list expanded";

      module.topics.forEach(topic => {
        const topicLi = document.createElement("li");
        topicLi.className = "topic-item";
        topicLi.textContent = topic.title;
        topicLi.dataset.id = topic.id;

        topicLi.addEventListener("click", () => {
          navigateToTopic(topic.id);
          if (window.innerWidth <= 768) {
            sidebarMenu.classList.remove("active");
          }
        });

        topicUl.appendChild(topicLi);
      });

      // Allow collapsing modules
      header.addEventListener("click", (e) => {
        e.stopPropagation();
        const isExpanded = header.classList.contains("expanded");
        header.classList.toggle("expanded", !isExpanded);
        topicUl.classList.toggle("expanded", !isExpanded);
      });

      moduleLi.appendChild(header);
      moduleLi.appendChild(topicUl);
      chaptersNavList.appendChild(moduleLi);
    });
  }

  // Filter Chapters & Topics by Search
  function filterSidebar(query) {
    const q = query.toLowerCase().trim();
    const modules = document.querySelectorAll(".module-item");

    modules.forEach((module, mIdx) => {
      const topics = module.querySelectorAll(".topic-item");
      let moduleHasMatch = false;

      topics.forEach(topic => {
        const topicId = topic.dataset.id;
        const topicData = findTopicById(topicId);
        
        const isMatch = topicData.title.toLowerCase().includes(q) ||
                        topicData.definition.toLowerCase().includes(q) ||
                        (topicData.quickRevision && topicData.quickRevision.toLowerCase().includes(q)) ||
                        topicData.syntax.toLowerCase().includes(q);

        if (isMatch || q === "") {
          topic.style.display = "block";
          moduleHasMatch = true;
        } else {
          topic.style.display = "none";
        }
      });

      const header = module.querySelector(".module-header");
      const list = module.querySelector(".topic-list");

      if (moduleHasMatch || q === "") {
        module.style.display = "block";
        if (q !== "") {
          header.classList.add("expanded");
          list.classList.add("expanded");
        }
      } else {
        module.style.display = "none";
      }
    });
  }

  // --- ROUTING / CONTENT LOADING ---
  function loadInitialTopic() {
    const hash = window.location.hash.substring(1);
    if (hash && findTopicById(hash)) {
      navigateToTopic(hash, false);
    } else if (sqlModules.length > 0 && sqlModules[0].topics.length > 0) {
      navigateToTopic(sqlModules[0].topics[0].id, false);
    }
  }

  function navigateToTopic(topicId, updateHash = true) {
    const topic = findTopicById(topicId);
    if (!topic) return;

    activeTopic = topic;
    
    // Update active state in sidebar
    document.querySelectorAll(".topic-item").forEach(item => {
      item.classList.toggle("active", item.dataset.id === topicId);
    });

    if (updateHash) {
      window.location.hash = topicId;
    }

    renderTopic(topic);
    document.querySelector(".main-panel").scrollTop = 0;
  }

  function findTopicById(topicId) {
    for (const mod of sqlModules) {
      const match = mod.topics.find(t => t.id === topicId);
      if (match) return match;
    }
    return null;
  }

  function findModuleByTopicId(topicId) {
    return sqlModules.find(mod => mod.topics.some(t => t.id === topicId));
  }

  // --- RENDERING ENGINE ---
  function renderTopic(topic) {
    const parentModule = findModuleByTopicId(topic.id);
    
    // Breadcrumbs
    headerBreadcrumbs.innerHTML = `
      <span>${parentModule.title}</span> 
      <span class="divider">/</span> 
      <span class="active">${topic.title}</span>
    `;

    // Title & Intro
    let html = `
      <h1 class="topic-title-main">${topic.title}</h1>
      <div class="section-divider"></div>
      
      <p class="definition-block">${topic.definition}</p>
      
      <div class="why-use-section">
        <strong>Why it's used:</strong>
        ${topic.whyUse}
      </div>
    `;

    // Diagram Trigger (Before Syntax)
    if (topic.hasDiagram) {
      html += renderDiagramWidget(topic.hasDiagram);
    }

    // Syntax Highlighted block
    html += `
      <h2 class="section-subheading" id="sec-syntax">SQL Syntax</h2>
      <div class="code-block-wrapper">
        <div class="code-header">
          <span class="code-title">STANDARD SQL SYNTAX</span>
          <button class="copy-btn copy-syntax-btn">Copy</button>
        </div>
        <div class="code-body">
          <div class="line-numbers">${generateLineNumbers(topic.syntax)}</div>
          <code class="code-lines">${highlightSQLKeywords(topic.syntax)}</code>
        </div>
      </div>
    `;

    // Example & Output Console
    html += `
      <h2 class="section-subheading" id="sec-example">Real-World Query Example</h2>
      <div class="code-block-wrapper">
        <div class="code-header">
          <span class="code-title">SQL EXECUTION CONSOLE</span>
          <button class="copy-btn copy-example-btn">Copy</button>
        </div>
        <div class="code-body">
          <div class="line-numbers">${generateLineNumbers(topic.example)}</div>
          <code class="code-lines">${highlightSQLKeywords(topic.example)}</code>
        </div>
        <div class="terminal-actions-bar">
          <button class="run-query-btn" id="runQueryBtn">
            <span>▶</span> Run Query
          </button>
        </div>
        
        <!-- Tabular Output simulation -->
        <div class="terminal-output-container" id="terminalOutput">
          <div class="output-header">QUERY EXECUTION SUCCESSFUL • ${topic.output.rows.length} ROWS RETURNED</div>
          <div class="output-body">
            <table class="output-table">
              <thead>
                <tr>
                  ${topic.output.headers.map(h => `<th>${escapeHTML(h)}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${topic.output.rows.map(row => `
                  <tr>
                    ${row.map(cell => `<td>${cell === "NULL" ? `<span style="color: var(--brand-accent); font-weight: bold;">NULL</span>` : escapeHTML(cell)}</td>`).join("")}
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    // Real World card
    if (topic.realWorldExample) {
      html += `
        <div class="real-world-box">
          <div class="real-world-title">⭐ Production Case Study</div>
          <div class="real-world-text">${topic.realWorldExample}</div>
        </div>
      `;
    }

    // Revision Summary Card (shown in revision mode, compiles quickRevision & memoryTrick)
    if (topic.quickRevision) {
      const bullets = topic.quickRevision.split("\n").map(line => `<li>${line.replace(/^[•\s*-]+/, "")}</li>`).join("");
      html += `
        <div class="revision-summary-card" id="sec-revision">
          <h4>⚡ Quick Recall Check</h4>
          <ul class="revision-bullets">
            ${bullets}
            ${topic.memoryTrick ? `<li><strong>Memory Shortcut:</strong> ${topic.memoryTrick}</li>` : ""}
          </ul>
        </div>
      `;
    }

    // Warnings & Memory Sticky Note (Non-revision mode visual cards)
    html += `
      <div class="normal-view-only">
        ${topic.commonMistakes ? `
          <div class="alert-card alert-warning">
            <span class="alert-icon">⚠️</span>
            <div class="alert-content">
              <h4>Common Pitfalls & Best Practices</h4>
              <p>${topic.commonMistakes}</p>
            </div>
          </div>
        ` : ""}
        
        ${topic.interviewNotes ? `
          <div class="alert-card alert-info">
            <span class="alert-icon">💡</span>
            <div class="alert-content">
              <h4>Placement Interview Tip</h4>
              <p>${topic.interviewNotes}</p>
            </div>
          </div>
        ` : ""}
      </div>
    `;

    // Interview Accordion Q&A
    if (topic.questions && topic.questions.length > 0) {
      html += `
        <h2 class="section-subheading" id="sec-faq">Placement Interview Q&As</h2>
        <div class="interview-accordion">
          ${topic.questions.map((q, idx) => `
            <div class="accordion-item">
              <div class="accordion-header">
                <span>Q${idx + 1}: ${q.q}</span>
                <span class="chevron">▼</span>
              </div>
              <div class="accordion-body">
                <div class="answer-text">${q.a}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `;
    }

    topicArticle.innerHTML = html;

    // Attach dynamic interactivity to topic components
    attachTopicEventListeners();
    buildTableOfContents();
  }

  // Attach topic-specific triggers
  function attachTopicEventListeners() {
    // Run query toggle
    const runBtn = document.getElementById("runQueryBtn");
    const output = document.getElementById("terminalOutput");
    if (runBtn && output) {
      runBtn.addEventListener("click", () => {
        const isActive = output.classList.contains("active");
        output.classList.toggle("active", !isActive);
        runBtn.innerHTML = isActive ? "<span>▶</span> Run Query" : "<span>⏳</span> Re-run Query";
      });
    }

    // Accordions
    const accItems = document.querySelectorAll(".accordion-item");
    accItems.forEach(item => {
      const header = item.querySelector(".accordion-header");
      header.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        
        // Close other FAQ items
        accItems.forEach(el => el.classList.remove("active"));
        
        if (!isActive) {
          item.classList.add("active");
        }
      });
    });

    // Self-test reveal click
    const answers = document.querySelectorAll(".answer-text");
    answers.forEach(ans => {
      ans.addEventListener("click", () => {
        if (isSelfTestMode) {
          ans.classList.toggle("revealed");
        }
      });
    });

    // Joins diagram interactive tab controls
    const joinTabs = document.querySelectorAll(".join-tab-btn");
    joinTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        joinTabs.forEach(btn => btn.classList.remove("active"));
        tab.classList.add("active");
        updateJoinsDiagramHighlight(tab.dataset.join);
      });
    });

    // Code block copy buttons
    const copySyntaxBtn = document.querySelector(".copy-syntax-btn");
    if (copySyntaxBtn) {
      copySyntaxBtn.addEventListener("click", () => {
        if (activeTopic && activeTopic.syntax) {
          navigator.clipboard.writeText(activeTopic.syntax).then(() => {
            copySyntaxBtn.textContent = 'Copied!';
            setTimeout(() => { copySyntaxBtn.textContent = 'Copy'; }, 2000);
          }).catch(err => {
            console.error('Failed to copy: ', err);
          });
        }
      });
    }

    const copyExampleBtn = document.querySelector(".copy-example-btn");
    if (copyExampleBtn) {
      copyExampleBtn.addEventListener("click", () => {
        if (activeTopic && activeTopic.example) {
          navigator.clipboard.writeText(activeTopic.example).then(() => {
            copyExampleBtn.textContent = 'Copied!';
            setTimeout(() => { copyExampleBtn.textContent = 'Copy'; }, 2000);
          }).catch(err => {
            console.error('Failed to copy: ', err);
          });
        }
      });
    }
  }

  // --- DYNAMIC INTERACTIVE SVGS ---
  function renderDiagramWidget(diagramId) {
    if (diagramId === "joins-diagram") {
      return `
        <div class="diagram-card" id="sec-diagram">
          <div class="diagram-title">Interactive JOIN Venn Visualization</div>
          <div class="joins-interactive-diagram">
            <div class="joins-btn-group">
              <button class="join-tab-btn active" data-join="inner">INNER JOIN</button>
              <button class="join-tab-btn" data-join="left">LEFT JOIN</button>
              <button class="join-tab-btn" data-join="right">RIGHT JOIN</button>
              <button class="join-tab-btn" data-join="full">FULL OUTER JOIN</button>
            </div>
            <div class="diagram-viewport">
              <svg viewBox="0 0 400 240" class="diagram-svg" id="joinsSvg">
                <!-- Definitions for overlapping clipping paths -->
                <defs>
                  <clipPath id="clipLeft">
                    <circle cx="150" cy="120" r="80" />
                  </clipPath>
                </defs>
                
                <!-- Left Circle Background (A) -->
                <circle cx="150" cy="120" r="80" class="svg-highlight" id="circleLeft" />
                
                <!-- Right Circle Background (B) -->
                <circle cx="250" cy="120" r="80" class="svg-unhighlight" id="circleRight" />
                
                <!-- Intersecting Region (Common Set) -->
                <path d="M 200 50 A 80 80 0 0 1 200 190 A 80 80 0 0 1 200 50 Z" class="svg-active-highlight" id="intersectionRegion" />
                
                <!-- Borders -->
                <circle cx="150" cy="120" r="80" fill="none" class="svg-stroke-main" />
                <circle cx="250" cy="120" r="80" fill="none" class="svg-stroke-main" />
                
                <!-- Text Labels -->
                <text x="110" y="125" class="svg-text">Table A</text>
                <text x="290" y="125" class="svg-text">Table B</text>
                <text x="200" y="220" class="svg-title" id="joinDiagramLabel">INNER JOIN (Matching Rows)</text>
              </svg>
            </div>
          </div>
        </div>
      `;
    } else if (diagramId === "execution-order") {
      return `
        <div class="diagram-card" id="sec-diagram">
          <div class="diagram-title">SQL Query Processing Pipeline</div>
          <div class="diagram-viewport">
            <svg viewBox="0 0 540 280" class="diagram-svg">
              <defs>
                <marker id="arrowhead" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--text-muted)" />
                </marker>
              </defs>
              
              <!-- Flow Steps -->
              <g transform="translate(10, 20)">
                <rect x="0" y="0" width="100" height="40" class="btree-node highlighted" />
                <text x="50" y="24" class="svg-text" text-anchor="middle">1. FROM / JOIN</text>
                
                <line x1="100" y1="20" x2="140" y2="20" class="btree-arrow highlighted" />
                
                <rect x="140" y="0" width="100" height="40" class="btree-node highlighted" />
                <text x="190" y="24" class="svg-text" text-anchor="middle">2. WHERE</text>
                
                <line x1="240" y1="20" x2="280" y2="20" class="btree-arrow highlighted" />
                
                <rect x="280" y="0" width="100" height="40" class="btree-node highlighted" />
                <text x="330" y="24" class="svg-text" text-anchor="middle">3. GROUP BY</text>
                
                <line x1="380" y1="20" x2="420" y2="20" class="btree-arrow highlighted" />
                
                <rect x="420" y="0" width="100" height="40" class="btree-node highlighted" />
                <text x="470" y="24" class="svg-text" text-anchor="middle">4. HAVING</text>
              </g>
              
              <!-- Vertical Connector -->
              <path d="M 480 80 L 480 140" class="btree-arrow highlighted" />
              
              <!-- Second Row Flow Steps -->
              <g transform="translate(10, 160)">
                <rect x="420" y="0" width="100" height="40" class="btree-node highlighted" />
                <text x="470" y="24" class="svg-text" text-anchor="middle">5. SELECT</text>
                
                <line x1="420" y1="20" x2="380" y2="20" class="btree-arrow highlighted" />
                
                <rect x="280" y="0" width="100" height="40" class="btree-node highlighted" />
                <text x="330" y="24" class="svg-text" text-anchor="middle">6. DISTINCT</text>
                
                <line x1="280" y1="20" x2="240" y2="20" class="btree-arrow highlighted" />
                
                <rect x="140" y="0" width="100" height="40" class="btree-node highlighted" />
                <text x="190" y="24" class="svg-text" text-anchor="middle">7. ORDER BY</text>
                
                <line x1="140" y1="20" x2="100" y2="20" class="btree-arrow highlighted" />
                
                <rect x="0" y="0" width="100" height="40" class="btree-node highlighted" />
                <text x="50" y="24" class="svg-text" text-anchor="middle">8. LIMIT</text>
              </g>
              
              <text x="270" y="250" class="svg-title">Logical Execution Path (Start to Finish)</text>
            </svg>
          </div>
        </div>
      `;
    } else if (diagramId === "normalization") {
      return `
        <div class="diagram-card" id="sec-diagram">
          <div class="diagram-title">Database Normalization Lifecycle Flow</div>
          <div class="diagram-viewport">
            <svg viewBox="0 0 500 240" class="diagram-svg">
              <defs>
                <marker id="arrowhead" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--text-muted)" />
                </marker>
              </defs>
              
              <!-- Normalization boxes -->
              <rect x="20" y="30" width="80" height="50" class="tx-box active" />
              <text x="60" y="55" class="svg-text" text-anchor="middle">UN-NF</text>
              <text x="60" y="70" class="svg-text" text-anchor="middle" font-size="9" fill="var(--text-muted)">Repeats</text>
              
              <line x1="100" y1="55" x2="135" y2="55" class="btree-arrow highlighted" />
              
              <rect x="140" y="30" width="80" height="50" class="tx-box active" />
              <text x="180" y="55" class="svg-text" text-anchor="middle">1NF</text>
              <text x="180" y="70" class="svg-text" text-anchor="middle" font-size="9" fill="var(--text-muted)">Atomic</text>
              
              <line x1="220" y1="55" x2="255" y2="55" class="btree-arrow highlighted" />
              
              <rect x="260" y="30" width="80" height="50" class="tx-box active" />
              <text x="300" y="55" class="svg-text" text-anchor="middle">2NF</text>
              <text x="300" y="70" class="svg-text" text-anchor="middle" font-size="9" fill="var(--text-muted)">No Partial</text>
              
              <line x1="340" y1="55" x2="375" y2="55" class="btree-arrow highlighted" />
              
              <rect x="380" y="30" width="80" height="50" class="tx-box active" />
              <text x="420" y="55" class="svg-text" text-anchor="middle">3NF</text>
              <text x="420" y="70" class="svg-text" text-anchor="middle" font-size="9" fill="var(--text-muted)">No Transitive</text>
              
              <!-- Path to BCNF -->
              <path d="M 420 80 L 420 120 L 250 120 L 250 150" class="btree-arrow highlighted" fill="none" />
              
              <rect x="210" y="150" width="80" height="50" class="tx-box commit" />
              <text x="250" y="175" class="svg-text" text-anchor="middle">BCNF</text>
              <text x="250" y="190" class="svg-text" text-anchor="middle" font-size="9" fill="var(--text-muted)">Key Determinant</text>
            </svg>
          </div>
        </div>
      `;
    } else if (diagramId === "btree") {
      return `
        <div class="diagram-card" id="sec-diagram">
          <div class="diagram-title">B+ Tree Index Traversal (O(log N) Lookup)</div>
          <div class="diagram-viewport">
            <svg viewBox="0 0 450 220" class="diagram-svg">
              <defs>
                <marker id="arrowhead" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--brand-primary)" />
                </marker>
              </defs>
              
              <!-- Root Node -->
              <rect x="185" y="10" width="80" height="30" class="btree-node highlighted" />
              <text x="225" y="30" class="svg-text" text-anchor="middle">Root: [ 50 ]</text>
              
              <!-- Branching lines -->
              <line x1="200" y1="40" x2="110" y2="75" class="btree-arrow highlighted" />
              <line x1="250" y1="40" x2="340" y2="75" class="btree-arrow highlighted" />
              
              <!-- Internal Nodes -->
              <rect x="70" y="80" width="80" height="30" class="btree-node highlighted" />
              <text x="110" y="100" class="svg-text" text-anchor="middle">[ 25 ] (&lt; 50)</text>
              
              <rect x="300" y="80" width="80" height="30" class="btree-node" />
              <text x="340" y="100" class="svg-text" text-anchor="middle">[ 75 ] (&gt;= 50)</text>
              
              <!-- Leaves branch indicators -->
              <line x1="85" y1="110" x2="45" y2="145" class="btree-arrow highlighted" />
              <line x1="135" y1="110" x2="175" y2="145" class="btree-arrow highlighted" />
              
              <!-- Leaf Nodes -->
              <rect x="10" y="150" width="80" height="30" class="btree-node highlighted" />
              <text x="50" y="170" class="svg-text" text-anchor="middle">Keys: 10, 20</text>
              
              <rect x="140" y="150" width="80" height="30" class="btree-node" />
              <text x="180" y="170" class="svg-text" text-anchor="middle">Keys: 30, 40</text>
              
              <!-- Linkage between leaf pages -->
              <line x1="90" y1="165" x2="135" y2="165" stroke="var(--brand-accent)" stroke-width="2" stroke-dasharray="3 3" />
            </svg>
          </div>
        </div>
      `;
    } else if (diagramId === "transactions") {
      return `
        <div class="diagram-card" id="sec-diagram">
          <div class="diagram-title">Transaction Lifecycle & ACID Boundaries</div>
          <div class="diagram-viewport">
            <svg viewBox="0 0 500 240" class="diagram-svg">
              <defs>
                <marker id="arrowhead" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--text-muted)" />
                </marker>
              </defs>
              
              <!-- Transaction States -->
              <rect x="10" y="90" width="110" height="40" class="tx-box active" />
              <text x="65" y="115" class="svg-text" text-anchor="middle">1. BEGIN TRANS</text>
              
              <line x1="120" y1="110" x2="160" y2="110" class="btree-arrow highlighted" />
              
              <rect x="160" y="90" width="110" height="40" class="tx-box active" />
              <text x="215" y="115" class="svg-text" text-anchor="middle">2. EXEC QUERIES</text>
              
              <!-- Branching pathways -->
              <line x1="270" y1="100" x2="330" y2="60" class="btree-arrow highlighted" />
              <line x1="270" y1="120" x2="330" y2="160" class="btree-arrow highlighted" />
              
              <!-- Success/Fail nodes -->
              <rect x="330" y="30" width="110" height="40" class="tx-box commit" />
              <text x="385" y="55" class="svg-text" text-anchor="middle">COMMIT (Save)</text>
              
              <rect x="330" y="150" width="110" height="40" class="tx-box rollback" />
              <text x="385" y="175" class="svg-text" text-anchor="middle">ROLLBACK (Undo)</text>
            </svg>
          </div>
        </div>
      `;
    }
    return "";
  }

  // Interactive joins highlighting rules
  function updateJoinsDiagramHighlight(joinType) {
    const circleLeft = document.getElementById("circleLeft");
    const circleRight = document.getElementById("circleRight");
    const intersection = document.getElementById("intersectionRegion");
    const label = document.getElementById("joinDiagramLabel");

    if (!circleLeft || !circleRight || !intersection) return;

    // Reset styles
    circleLeft.className.baseVal = "svg-unhighlight";
    circleRight.className.baseVal = "svg-unhighlight";
    intersection.className.baseVal = "svg-unhighlight";

    if (joinType === "inner") {
      intersection.className.baseVal = "svg-active-highlight";
      label.textContent = "INNER JOIN (Intersections Only)";
    } else if (joinType === "left") {
      circleLeft.className.baseVal = "svg-active-highlight";
      intersection.className.baseVal = "svg-active-highlight";
      label.textContent = "LEFT JOIN (All A + Matching B)";
    } else if (joinType === "right") {
      circleRight.className.baseVal = "svg-active-highlight";
      intersection.className.baseVal = "svg-active-highlight";
      label.textContent = "RIGHT JOIN (All B + Matching A)";
    } else if (joinType === "full") {
      circleLeft.className.baseVal = "svg-active-highlight";
      circleRight.className.baseVal = "svg-active-highlight";
      intersection.className.baseVal = "svg-active-highlight";
      label.textContent = "FULL OUTER JOIN (Complete Union)";
    }
  }

  // --- TABLE OF CONTENTS SIDEBAR ---
  function buildTableOfContents() {
    tocList.innerHTML = "";
    
    const items = [
      { id: "sec-syntax", label: "SQL Syntax" },
      { id: "sec-example", label: "Query Example" }
    ];

    if (activeTopic.hasDiagram) {
      items.unshift({ id: "sec-diagram", label: "Diagram Flow" });
    }
    
    if (activeTopic.quickRevision) {
      items.push({ id: "sec-revision", label: "Quick Recall" });
    }
    
    if (activeTopic.questions && activeTopic.questions.length > 0) {
      items.push({ id: "sec-faq", label: "Interview Q&As" });
    }

    items.forEach((item, index) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.className = "toc-item-link" + (index === 0 ? " active" : "");
      a.textContent = item.label;
      
      a.addEventListener("click", () => {
        const el = document.getElementById(item.id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          
          document.querySelectorAll(".toc-item-link").forEach(lnk => lnk.classList.remove("active"));
          a.classList.add("active");
        }
      });
      
      li.appendChild(a);
      tocList.appendChild(li);
    });
  }

  function escapeHTML(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // --- SYNTAX HIGHLIGHTING (PRISM / FALLBACK) ---
  function highlightSQLKeywords(code) {
    if (!code) return "";
    if (window.Prism && window.Prism.languages.sql) {
      return Prism.highlight(code, Prism.languages.sql, 'sql');
    }
    return escapeHTML(code);
  }

  function generateLineNumbers(code) {
    if (!code) return "1";
    const lineCount = code.split("\n").length;
    let numHtml = "";
    for (let i = 1; i <= lineCount; i++) {
      numHtml += `<span>${i}</span>\n`;
    }
    return numHtml;
  }

  // Kickstart Application
  init();
});
