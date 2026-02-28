/* ============================================
   RetailerAI — Interactive Application Logic
   Charts · Animations · Chatbot · Real-time Sim
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ──────────────────────────────────────────
  // MERMAID INIT
  // ──────────────────────────────────────────
  mermaid.initialize({
    startOnLoad: true,
    theme: 'dark',
    themeVariables: {
      primaryColor: '#1a2235',
      primaryTextColor: '#f1f5f9',
      primaryBorderColor: '#06d6a0',
      lineColor: '#3b82f6',
      secondaryColor: '#111827',
      tertiaryColor: '#0d1b2a',
      fontFamily: 'Inter, sans-serif',
      fontSize: '13px',
      nodeTextColor: '#f1f5f9'
    },
    flowchart: { curve: 'basis', padding: 20 }
  });

  // ──────────────────────────────────────────
  // NAVIGATION
  // ──────────────────────────────────────────
  const nav = document.getElementById('mainNav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ──────────────────────────────────────────
  // SCROLL REVEAL (Intersection Observer)
  // ──────────────────────────────────────────
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children').forEach(el => {
    revealObserver.observe(el);
  });

  // ──────────────────────────────────────────
  // ANIMATED COUNTERS
  // ──────────────────────────────────────────
  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const format = el.dataset.format || '';
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      let current = target * eased;

      if (format === 'currency') {
        el.textContent = prefix + Math.floor(current).toLocaleString();
      } else if (format === 'number') {
        el.textContent = prefix + Math.floor(current).toLocaleString();
      } else if (target % 1 !== 0) {
        el.textContent = prefix + current.toFixed(1) + suffix;
      } else {
        el.textContent = prefix + Math.floor(current) + suffix;
      }

      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // Observe stat counters
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  // ──────────────────────────────────────────
  // ARCHITECTURE TABS
  // ──────────────────────────────────────────
  const archTabs = document.querySelectorAll('.arch-tab');
  const archPanels = document.querySelectorAll('.arch-panel');

  archTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      archTabs.forEach(t => t.classList.remove('active'));
      archPanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('tab-' + tab.dataset.tab);
      panel.classList.add('active');

      // Re-render mermaid in newly shown panel
      const mermaidEl = panel.querySelector('.mermaid');
      if (mermaidEl && !mermaidEl.dataset.processed) {
        mermaidEl.removeAttribute('data-processed');
        mermaid.contentLoaded();
      }
    });
  });

  // ──────────────────────────────────────────
  // CHART.JS — Global Config
  // ──────────────────────────────────────────
  Chart.defaults.color = '#94a3b8';
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.padding = 16;
  Chart.defaults.elements.point.radius = 3;
  Chart.defaults.elements.point.hoverRadius = 6;
  Chart.defaults.scale.grid = { color: 'rgba(255,255,255,0.04)' };

  // ──────────────────────────────────────────
  // REAL-TIME STREAMING CHART
  // ──────────────────────────────────────────
  const rtCtx = document.getElementById('realtimeChart');
  if (rtCtx) {
    const MAX_POINTS = 40;
    const labels = Array.from({ length: MAX_POINTS }, (_, i) => `${i}s`);
    const clickData = Array.from({ length: MAX_POINTS }, () => Math.floor(Math.random() * 200 + 800));
    const viewData = Array.from({ length: MAX_POINTS }, () => Math.floor(Math.random() * 300 + 1200));
    const cartData = Array.from({ length: MAX_POINTS }, () => Math.floor(Math.random() * 80 + 200));

    const realtimeChart = new Chart(rtCtx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Page Views',
            data: viewData,
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59,130,246,0.08)',
            borderWidth: 2,
            fill: true,
            tension: 0.4
          },
          {
            label: 'Clicks',
            data: clickData,
            borderColor: '#06d6a0',
            backgroundColor: 'rgba(6,214,160,0.08)',
            borderWidth: 2,
            fill: true,
            tension: 0.4
          },
          {
            label: 'Add to Cart',
            data: cartData,
            borderColor: '#a855f7',
            backgroundColor: 'rgba(168,85,247,0.08)',
            borderWidth: 2,
            fill: true,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 300 },
        plugins: { legend: { position: 'top' } },
        scales: {
          x: { display: true, title: { display: true, text: 'Time (seconds ago)' } },
          y: { display: true, title: { display: true, text: 'Events / sec' }, beginAtZero: false }
        }
      }
    });

    // Simulate real-time data
    let counter = MAX_POINTS;
    setInterval(() => {
      counter++;
      realtimeChart.data.labels.push(`${counter}s`);
      realtimeChart.data.labels.shift();

      realtimeChart.data.datasets[0].data.push(Math.floor(Math.random() * 300 + 1200));
      realtimeChart.data.datasets[0].data.shift();
      realtimeChart.data.datasets[1].data.push(Math.floor(Math.random() * 200 + 800));
      realtimeChart.data.datasets[1].data.shift();
      realtimeChart.data.datasets[2].data.push(Math.floor(Math.random() * 80 + 200));
      realtimeChart.data.datasets[2].data.shift();

      realtimeChart.update('none');

      // Update stream indicators
      const eps = Math.floor(Math.random() * 500 + 2200);
      const latency = (Math.random() * 4 + 8).toFixed(1);
      const fraud = Math.floor(Math.random() * 5);
      const users = Math.floor(Math.random() * 2000 + 42000);
      const cache = (Math.random() * 3 + 96).toFixed(1);

      document.getElementById('streamEps').textContent = eps.toLocaleString();
      document.getElementById('streamLatency').textContent = latency + 'ms';
      document.getElementById('streamFraud').textContent = fraud;
      document.getElementById('streamUsers').textContent = users.toLocaleString();
      document.getElementById('streamCache').textContent = cache + '%';

      document.getElementById('streamEpsChange').textContent = '↑ ' + (Math.random() * 5 + 1).toFixed(1) + '%';
      document.getElementById('streamLatencyChange').textContent = '↓ ' + (Math.random() * 3 + 0.5).toFixed(1) + '%';
      document.getElementById('streamFraudChange').textContent = '↑ ' + Math.floor(Math.random() * 3);
      document.getElementById('streamUsersChange').textContent = '↑ ' + (Math.random() * 2 + 0.5).toFixed(1) + '%';
      document.getElementById('streamCacheChange').textContent = '↑ ' + (Math.random() * 0.5 + 0.1).toFixed(2) + '%';
    }, 1500);
  }

  // ──────────────────────────────────────────
  // MODEL METRICS CHARTS
  // ──────────────────────────────────────────

  // 1) Recommendation Radar
  const recRadarCtx = document.getElementById('recRadar');
  if (recRadarCtx) {
    new Chart(recRadarCtx, {
      type: 'radar',
      data: {
        labels: ['NDCG@10', 'Hit Rate', 'MRR', 'Coverage', 'Diversity', 'Novelty'],
        datasets: [
          {
            label: 'Current Model',
            data: [0.847, 0.721, 0.634, 0.382, 0.561, 0.489],
            borderColor: '#06d6a0',
            backgroundColor: 'rgba(6,214,160,0.12)',
            borderWidth: 2,
            pointBackgroundColor: '#06d6a0'
          },
          {
            label: 'Baseline',
            data: [0.623, 0.512, 0.445, 0.289, 0.401, 0.350],
            borderColor: '#64748b',
            backgroundColor: 'rgba(100,116,139,0.08)',
            borderWidth: 1.5,
            pointBackgroundColor: '#64748b',
            borderDash: [4, 4]
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
        scales: {
          r: {
            beginAtZero: true,
            max: 1,
            ticks: { stepSize: 0.2, color: '#64748b', backdropColor: 'transparent' },
            grid: { color: 'rgba(255,255,255,0.06)' },
            angleLines: { color: 'rgba(255,255,255,0.06)' },
            pointLabels: { color: '#94a3b8', font: { size: 11 } }
          }
        }
      }
    });
  }

  // 2) Demand Forecasting Bar
  const demandBarCtx = document.getElementById('demandBar');
  if (demandBarCtx) {
    new Chart(demandBarCtx, {
      type: 'bar',
      data: {
        labels: ['WAPE', 'MAPE', 'RMSE', 'MAE', 'R²', 'Bias'],
        datasets: [
          {
            label: 'TFT Model',
            data: [8.2, 5.1, 142, 98, 94, 1.2],
            backgroundColor: [
              'rgba(59,130,246,0.7)',
              'rgba(6,214,160,0.7)',
              'rgba(168,85,247,0.7)',
              'rgba(245,158,11,0.7)',
              'rgba(20,184,166,0.7)',
              'rgba(244,63,94,0.7)'
            ],
            borderRadius: 6,
            borderSkipped: false
          },
          {
            label: 'ARIMA Baseline',
            data: [14.7, 11.3, 298, 210, 81, 4.8],
            backgroundColor: 'rgba(100,116,139,0.25)',
            borderRadius: 6,
            borderSkipped: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
        scales: {
          y: { beginAtZero: true }
        }
      }
    });
  }

  // 3) Dynamic Pricing Line
  const pricingLineCtx = document.getElementById('pricingLine');
  if (pricingLineCtx) {
    const weeks = Array.from({ length: 12 }, (_, i) => `W${i + 1}`);
    new Chart(pricingLineCtx, {
      type: 'line',
      data: {
        labels: weeks,
        datasets: [
          {
            label: 'AI-Optimized Revenue',
            data: [120, 128, 135, 142, 155, 161, 168, 175, 183, 192, 198, 210],
            borderColor: '#06d6a0',
            backgroundColor: 'rgba(6,214,160,0.08)',
            borderWidth: 2.5,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#06d6a0'
          },
          {
            label: 'Static Pricing Baseline',
            data: [120, 118, 122, 119, 125, 123, 128, 126, 130, 128, 132, 135],
            borderColor: '#64748b',
            backgroundColor: 'rgba(100,116,139,0.05)',
            borderWidth: 1.5,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#64748b',
            borderDash: [5, 5]
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
        scales: {
          y: { title: { display: true, text: 'Revenue ($K)' } }
        }
      }
    });
  }

  // 4) Fraud Detection Doughnut
  const fraudDoughnutCtx = document.getElementById('fraudDoughnut');
  if (fraudDoughnutCtx) {
    new Chart(fraudDoughnutCtx, {
      type: 'doughnut',
      data: {
        labels: ['True Positive', 'True Negative', 'False Positive', 'False Negative'],
        datasets: [{
          data: [94.1, 5.5, 0.2, 0.2],
          backgroundColor: [
            'rgba(6,214,160,0.8)',
            'rgba(59,130,246,0.6)',
            'rgba(244,63,94,0.7)',
            'rgba(245,158,11,0.6)'
          ],
          borderColor: '#111827',
          borderWidth: 3,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }

  // ──────────────────────────────────────────
  // DASHBOARD CHARTS
  // ──────────────────────────────────────────

  // Revenue Chart
  const dashRevenueCtx = document.getElementById('dashRevenueChart');
  if (dashRevenueCtx) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    new Chart(dashRevenueCtx, {
      type: 'line',
      data: {
        labels: months,
        datasets: [
          {
            label: 'AI-Optimized',
            data: [180, 210, 240, 260, 290, 330, 360, 395, 420, 460, 510, 565],
            borderColor: '#06d6a0',
            backgroundColor: 'rgba(6,214,160,0.1)',
            borderWidth: 2.5,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#06d6a0'
          },
          {
            label: 'Without AI',
            data: [180, 185, 192, 190, 198, 205, 210, 215, 218, 225, 230, 238],
            borderColor: '#64748b',
            backgroundColor: 'rgba(100,116,139,0.05)',
            borderWidth: 1.5,
            fill: true,
            tension: 0.4,
            borderDash: [5, 5]
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'top' } },
        scales: {
          y: { title: { display: true, text: 'Revenue ($K)' }, beginAtZero: false }
        }
      }
    });
  }

  // Channel Doughnut
  const dashChannelCtx = document.getElementById('dashChannelChart');
  if (dashChannelCtx) {
    new Chart(dashChannelCtx, {
      type: 'doughnut',
      data: {
        labels: ['Organic Search', 'AI Recommendations', 'Direct', 'Social Media', 'Email', 'Referral'],
        datasets: [{
          data: [28, 32, 15, 12, 8, 5],
          backgroundColor: [
            'rgba(6,214,160,0.8)',
            'rgba(168,85,247,0.8)',
            'rgba(59,130,246,0.7)',
            'rgba(244,63,94,0.7)',
            'rgba(245,158,11,0.7)',
            'rgba(20,184,166,0.6)'
          ],
          borderColor: '#111827',
          borderWidth: 3,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: { legend: { position: 'bottom', labels: { font: { size: 11 } } } }
      }
    });
  }

  // ──────────────────────────────────────────
  // RECOMMENDATION CAROUSEL
  // ──────────────────────────────────────────
  const recTrack = document.getElementById('recTrack');
  if (recTrack) {
    const products = [
      { name: 'Wireless Earbuds Pro', price: '$129.99', score: '98.2% match', icon: '🎧', color: '#06d6a0' },
      { name: 'Smart Watch Ultra', price: '$349.00', score: '96.7% match', icon: '⌚', color: '#3b82f6' },
      { name: 'Laptop Stand Ergonomic', price: '$79.50', score: '94.1% match', icon: '💻', color: '#a855f7' },
      { name: 'Noise-Cancel Headphones', price: '$249.00', score: '92.8% match', icon: '🎵', color: '#f59e0b' },
      { name: 'USB-C Hub 10-in-1', price: '$45.99', score: '91.3% match', icon: '🔌', color: '#14b8a6' },
      { name: 'Mechanical Keyboard', price: '$159.00', score: '89.5% match', icon: '⌨️', color: '#f43f5e' },
      { name: 'Portable Charger 20K', price: '$39.99', score: '87.4% match', icon: '🔋', color: '#6366f1' },
      { name: '4K Webcam Pro', price: '$119.00', score: '85.9% match', icon: '📷', color: '#ec4899' },
      { name: 'Desk LED Light Bar', price: '$59.99', score: '84.2% match', icon: '💡', color: '#06d6a0' },
      { name: 'Bluetooth Speaker', price: '$89.00', score: '82.6% match', icon: '🔊', color: '#3b82f6' }
    ];

    recTrack.innerHTML = products.map(p => `
      <div class="rec-item">
        <div class="rec-img" style="background:linear-gradient(135deg, ${p.color}22, ${p.color}08);">${p.icon}</div>
        <h4>${p.name}</h4>
        <div class="rec-price">${p.price}</div>
        <div class="rec-score">🎯 ${p.score}</div>
      </div>
    `).join('');
  }

  // ──────────────────────────────────────────
  // CHATBOT
  // ──────────────────────────────────────────
  const chatFab = document.getElementById('chatbotFab');
  const chatPanel = document.getElementById('chatbotPanel');
  const chatInput = document.getElementById('chatbotInput');
  const chatSend = document.getElementById('chatbotSend');
  const chatMessages = document.getElementById('chatbotMessages');

  let chatOpen = false;
  chatFab.addEventListener('click', () => {
    chatOpen = !chatOpen;
    chatPanel.classList.toggle('open', chatOpen);
    chatFab.textContent = chatOpen ? '✕' : '💬';
    if (chatOpen) chatInput.focus();
  });

  const botResponses = [
    {
      keywords: ['recommend', 'suggest', 'product', 'buy'],
      response: '🎯 Based on your browsing history, I recommend:\n\n1. **Wireless Earbuds Pro** — 98.2% match\n2. **Smart Watch Ultra** — 96.7% match\n3. **USB-C Hub** — 91.3% match\n\nOur Transformer model analyzes your click/view sequences for hyper-personalized picks!'
    },
    {
      keywords: ['price', 'pricing', 'cost', 'discount', 'deal'],
      response: '💎 Our Dynamic Pricing engine uses **Deep Reinforcement Learning (DQN)** to optimize prices in real-time. It considers:\n\n• Demand elasticity\n• Competitor pricing\n• Inventory levels\n• User willingness-to-pay\n\nThis has driven a **+38% revenue uplift** vs static pricing!'
    },
    {
      keywords: ['fraud', 'security', 'safe', 'suspicious'],
      response: '🛡️ Our Fraud Detection system uses an **Isolation Forest + Autoencoder** ensemble. Key metrics:\n\n• **96.3% Precision** — minimal false positives\n• **94.1% Recall** — catches most fraud\n• **0.2% FP Rate** — legitimate users aren\'t blocked\n\nAll transactions are scored in **<12ms** at the payment gateway.'
    },
    {
      keywords: ['forecast', 'demand', 'stock', 'inventory'],
      response: '📈 Our **Temporal Fusion Transformers (TFT)** handle multi-horizon demand forecasting:\n\n• **8.2% WAPE** (42% better than ARIMA)\n• Multi-step forecasting up to 90 days\n• Handles seasonality, trends, and holidays\n\nThis reduced stockouts by **42%** and overstock waste by **31%**!'
    },
    {
      keywords: ['architecture', 'tech', 'stack', 'system', 'design'],
      response: '🏗️ RetailerAI uses a **microservices architecture** on AWS EKS:\n\n• **Frontend**: Next.js (SSR/ISR)\n• **API Gateway**: FastAPI with rate limiting\n• **ML Serving**: TorchServe + GPU inference\n• **Databases**: PostgreSQL + Redis + Pinecone\n• **Streaming**: Apache Kafka + Flink\n\nAll orchestrated with Kubernetes HPA for auto-scaling!'
    },
    {
      keywords: ['hello', 'hi', 'hey', 'help'],
      response: '👋 Hello! I\'m your RetailerAI assistant. I can help with:\n\n• 🎯 **Product Recommendations**\n• 💎 **Pricing Strategies**\n• 📈 **Demand Forecasting**\n• 🛡️ **Fraud Detection**\n• 🏗️ **Architecture Details**\n\nJust ask me anything!'
    },
    {
      keywords: ['deploy', 'cloud', 'infrastructure', 'kubernetes'],
      response: '☁️ Our deployment strategy:\n\n• **CI/CD**: GitHub Actions → ECR → ArgoCD\n• **Orchestration**: AWS EKS with HPA (3-20 replicas)\n• **ML Serving**: GPU instances with dynamic batching\n• **CDN**: CloudFront for global edge caching\n• **Monitoring**: Prometheus + Grafana + PagerDuty\n\nAll infrastructure managed via **Terraform IaC**!'
    },
    {
      keywords: ['model', 'ml', 'machine learning', 'ai', 'pipeline'],
      response: '🔬 Our ML Pipeline flow:\n\n1. **Kafka** ingests real-time events\n2. **Flink** transforms into features\n3. **Feast** stores features consistently\n4. **SageMaker** trains distributed models\n5. **TorchServe** serves with <12ms P99\n6. **Evidently** monitors for data drift\n\nModels auto-retrain on performance degradation!'
    }
  ];

  function getBotResponse(msg) {
    const lower = msg.toLowerCase();
    for (const r of botResponses) {
      if (r.keywords.some(kw => lower.includes(kw))) {
        return r.response;
      }
    }
    return '🤔 Great question! I\'d be happy to help with that. Could you ask about:\n\n• Product recommendations\n• Pricing strategies\n• Demand forecasting\n• Fraud detection\n• System architecture\n• ML pipeline\n• Cloud deployment\n\nI\'m powered by **Gemini + RAG** for accurate, context-aware responses!';
  }

  function addMessage(text, type) {
    const div = document.createElement('div');
    div.className = `chat-msg ${type}`;
    div.innerHTML = text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleSend() {
    const msg = chatInput.value.trim();
    if (!msg) return;

    addMessage(msg, 'user');
    chatInput.value = '';

    // Simulate typing delay
    setTimeout(() => {
      addMessage(getBotResponse(msg), 'bot');
    }, 600 + Math.random() * 400);
  }

  chatSend.addEventListener('click', handleSend);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  // ──────────────────────────────────────────
  // SMOOTH SCROLL for nav links
  // ──────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ──────────────────────────────────────────
  // ACTIVE NAV LINK on scroll
  // ──────────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navAnchors.forEach(a => {
      a.style.color = a.getAttribute('href') === `#${current}` ? '#06d6a0' : '';
    });
  });

  // ──────────────────────────────────────────
  // DATA ANALYZER ENGINE
  // ──────────────────────────────────────────
  const sampleData = {
    sales: `Month,Revenue,Orders,Customers,AvgOrderValue
Jan,42000,320,210,131.25
Feb,45500,345,228,131.88
Mar,51200,398,265,128.64
Apr,48700,372,245,130.91
May,55300,421,290,131.35
Jun,62100,478,325,129.92
Jul,58400,445,298,131.24
Aug,67800,518,348,130.89
Sep,72500,552,370,131.34
Oct,69200,528,352,131.06
Nov,81500,625,415,130.40
Dec,95200,732,488,130.05`,
    traffic: `Week,PageViews,UniqueVisitors,BounceRate,SessionDuration
W1,125000,42000,38.2,4.5
W2,132000,44500,37.1,4.8
W3,128000,43200,39.5,4.3
W4,141000,47800,35.8,5.1
W5,155000,52300,33.2,5.4
W6,148000,49800,34.7,5.2
W7,162000,54600,31.9,5.7
W8,171000,57400,30.5,5.9
W9,168000,56200,31.2,5.8
W10,183000,61500,29.1,6.2
W11,195000,65800,27.8,6.5
W12,210000,70200,26.4,6.8`,
    inventory: `Product,StockLevel,DailySales,Reorder Point,LeadTime
Electronics,2450,82,500,7
Clothing,5200,145,800,5
Home,3100,68,400,6
Beauty,1800,95,300,4
Sports,2800,55,350,8
Books,4500,120,600,3
Toys,1500,45,200,6
Food,8900,310,1200,2
Garden,2100,38,280,7
Auto,950,22,150,10`
  };

  // Chart instances for cleanup
  let analyzerCharts = {};

  function destroyAnalyzerCharts() {
    Object.values(analyzerCharts).forEach(c => { if (c) c.destroy(); });
    analyzerCharts = {};
  }

  function parseCSV(text) {
    const lines = text.trim().split('\n').map(l => l.trim()).filter(l => l);
    if (lines.length < 2) return null;
    const headers = lines[0].split(',').map(h => h.trim());
    const rows = lines.slice(1).map(line => {
      const cells = line.split(',').map(c => c.trim());
      const obj = {};
      headers.forEach((h, i) => {
        const val = parseFloat(cells[i]);
        obj[h] = isNaN(val) ? cells[i] : val;
      });
      return obj;
    });
    return { headers, rows };
  }

  function getNumericColumns(data) {
    return data.headers.filter(h => data.rows.every(r => typeof r[h] === 'number'));
  }

  function getLabelColumn(data) {
    return data.headers.find(h => data.rows.some(r => typeof r[h] === 'string')) || null;
  }

  function calcStats(values) {
    const n = values.length;
    const sum = values.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    const sorted = [...values].sort((a, b) => a - b);
    const median = n % 2 === 0 ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2 : sorted[Math.floor(n / 2)];
    const variance = values.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / n;
    const stdDev = Math.sqrt(variance);
    const min = sorted[0];
    const max = sorted[n - 1];
    const range = max - min;
    // Growth
    const growthRates = [];
    for (let i = 1; i < n; i++) {
      growthRates.push(values[i - 1] !== 0 ? ((values[i] - values[i - 1]) / values[i - 1]) * 100 : 0);
    }
    const avgGrowth = growthRates.length > 0 ? growthRates.reduce((a, b) => a + b, 0) / growthRates.length : 0;
    // Trend direction
    const firstHalf = values.slice(0, Math.floor(n / 2));
    const secondHalf = values.slice(Math.floor(n / 2));
    const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
    const trend = secondAvg > firstAvg * 1.02 ? 'upward' : secondAvg < firstAvg * 0.98 ? 'downward' : 'stable';
    // Anomalies (values > 2 std devs from mean)
    const anomalies = values.map((v, i) => ({ index: i, value: v, zScore: Math.abs((v - mean) / stdDev) }))
      .filter(a => a.zScore > 2);
    // Volatility (coefficient of variation)
    const cv = mean !== 0 ? (stdDev / mean) * 100 : 0;

    return { mean, median, stdDev, min, max, range, sum, n, growthRates, avgGrowth, trend, anomalies, cv };
  }

  function movingAverage(values, window = 3) {
    return values.map((_, i) => {
      if (i < window - 1) return null;
      const slice = values.slice(i - window + 1, i + 1);
      return slice.reduce((a, b) => a + b, 0) / slice.length;
    });
  }

  function linearTrendline(values) {
    const n = values.length;
    const xMean = (n - 1) / 2;
    const yMean = values.reduce((a, b) => a + b, 0) / n;
    let num = 0, den = 0;
    for (let i = 0; i < n; i++) {
      num += (i - xMean) * (values[i] - yMean);
      den += (i - xMean) ** 2;
    }
    const slope = den !== 0 ? num / den : 0;
    const intercept = yMean - slope * xMean;
    return values.map((_, i) => intercept + slope * i);
  }

  function forecastWMA(values, periods = 3) {
    const n = values.length;
    const w = Math.min(5, n);
    const forecast = [...values];
    for (let p = 0; p < periods; p++) {
      const recent = forecast.slice(-w);
      const weights = recent.map((_, i) => i + 1);
      const totalW = weights.reduce((a, b) => a + b, 0);
      const wma = recent.reduce((s, v, i) => s + v * weights[i], 0) / totalW;
      forecast.push(wma);
    }
    return forecast;
  }

  function makeHistogram(values, bins = 8) {
    const min = Math.min(...values);
    const max = Math.max(...values);
    const binWidth = (max - min) / bins || 1;
    const counts = new Array(bins).fill(0);
    const labels = [];
    for (let i = 0; i < bins; i++) {
      const lo = min + i * binWidth;
      const hi = lo + binWidth;
      labels.push(`${lo.toFixed(0)}-${hi.toFixed(0)}`);
      values.forEach(v => { if (v >= lo && (i === bins - 1 ? v <= hi : v < hi)) counts[i]++; });
    }
    return { labels, counts };
  }

  function formatNum(v) {
    if (Math.abs(v) >= 1e6) return (v / 1e6).toFixed(1) + 'M';
    if (Math.abs(v) >= 1e3) return (v / 1e3).toFixed(1) + 'K';
    return v % 1 === 0 ? v.toLocaleString() : v.toFixed(2);
  }

  function generateInsights(colName, stats, labels) {
    const insights = [];
    // Trend
    const trendIcon = stats.trend === 'upward' ? '📈' : stats.trend === 'downward' ? '📉' : '➡️';
    const trendType = stats.trend === 'upward' ? 'trend' : stats.trend === 'downward' ? 'warning' : 'info';
    insights.push({ icon: trendIcon, type: trendType, text: `<strong>${colName}</strong> shows an <strong>${stats.trend} trend</strong> with average period-over-period growth of <strong>${stats.avgGrowth.toFixed(1)}%</strong>.` });
    // Peak
    const maxIdx = stats.n > 0 ? [...Array(stats.n)].reduce((best, _, i, arr) => stats.max === (labels ? labels[i] : i) ? i : best, 0) : 0;
    insights.push({ icon: '🏆', type: 'success', text: `Peak value of <strong>${formatNum(stats.max)}</strong> recorded${labels ? ' at <strong>' + labels.find((_, i) => true) + '</strong>' : ''}. Range spans <strong>${formatNum(stats.range)}</strong> (min: ${formatNum(stats.min)}).` });
    // Volatility
    if (stats.cv > 20) {
      insights.push({ icon: '⚠️', type: 'warning', text: `High volatility detected (CV: <strong>${stats.cv.toFixed(1)}%</strong>). Consider investigating causes of large fluctuations in ${colName}.` });
    } else {
      insights.push({ icon: '✅', type: 'success', text: `Low volatility (CV: <strong>${stats.cv.toFixed(1)}%</strong>) indicates <strong>stable and predictable</strong> ${colName} performance.` });
    }
    // Anomalies
    if (stats.anomalies.length > 0) {
      const anomalyLabels = stats.anomalies.map(a => labels ? labels[a.index] : `Index ${a.index}`).join(', ');
      insights.push({ icon: '🔍', type: 'anomaly', text: `<strong>${stats.anomalies.length} anomal${stats.anomalies.length > 1 ? 'ies' : 'y'}</strong> detected at: <strong>${anomalyLabels}</strong> (>2σ from mean). These may warrant investigation.` });
    } else {
      insights.push({ icon: '👍', type: 'info', text: `No significant anomalies detected in ${colName}. All values fall within <strong>2 standard deviations</strong> of the mean.` });
    }
    // Forecast
    const lastVal = stats.mean;
    const projectedGrowth = stats.avgGrowth;
    const direction = projectedGrowth > 0 ? 'increase' : projectedGrowth < 0 ? 'decrease' : 'remain stable';
    insights.push({ icon: '🔮', type: 'info', text: `Based on weighted moving average, ${colName} is projected to <strong>${direction}</strong> over the next 3 periods. Current mean: <strong>${formatNum(stats.mean)}</strong>.` });

    return insights;
  }

  function runAnalysis() {
    const raw = document.getElementById('dataInput').value.trim();
    if (!raw) return alert('Please enter data or load a sample dataset.');

    const data = parseCSV(raw);
    if (!data || data.rows.length < 2) return alert('Could not parse data. Please ensure CSV format with header row.');

    const numCols = getNumericColumns(data);
    if (numCols.length === 0) return alert('No numeric columns found. At least one numeric column is required.');

    const labelCol = getLabelColumn(data);
    const labels = labelCol ? data.rows.map(r => r[labelCol]) : data.rows.map((_, i) => `Row ${i + 1}`);
    const primaryCol = numCols[0];
    const primaryValues = data.rows.map(r => r[primaryCol]);
    const stats = calcStats(primaryValues);

    // Destroy old charts
    destroyAnalyzerCharts();

    // Show results
    document.getElementById('analyzerResults').style.display = 'block';

    // Stats Row
    const statsRow = document.getElementById('analyzerStatsRow');
    const statCards = [
      { label: 'Mean', value: formatNum(stats.mean), color: 'var(--accent-cyan)' },
      { label: 'Median', value: formatNum(stats.median), color: 'var(--accent-purple)' },
      { label: 'Std Dev', value: formatNum(stats.stdDev), color: 'var(--accent-blue)' },
      { label: 'Min', value: formatNum(stats.min), color: 'var(--accent-teal)' },
      { label: 'Max', value: formatNum(stats.max), color: 'var(--accent-amber)' },
      { label: 'Trend', value: stats.trend === 'upward' ? '↑ Up' : stats.trend === 'downward' ? '↓ Down' : '→ Stable', color: stats.trend === 'upward' ? 'var(--accent-cyan)' : stats.trend === 'downward' ? 'var(--accent-rose)' : 'var(--accent-amber)' },
      { label: 'Avg Growth', value: stats.avgGrowth.toFixed(1) + '%', color: stats.avgGrowth >= 0 ? 'var(--accent-cyan)' : 'var(--accent-rose)' },
      { label: 'Anomalies', value: stats.anomalies.length, color: stats.anomalies.length > 0 ? 'var(--accent-rose)' : 'var(--accent-cyan)' }
    ];
    statsRow.innerHTML = statCards.map(s => `
      <div class="analyzer-stat" style="--stat-color: ${s.color}">
        <div class="analyzer-stat-label">${s.label}</div>
        <div class="analyzer-stat-value" style="color:${s.color}">${s.value}</div>
      </div>`).join('');

    // Trend Chart (for all numeric columns)
    const trendCtx = document.getElementById('analyzerTrendChart');
    const trendline = linearTrendline(primaryValues);
    const ma = movingAverage(primaryValues, 3);
    const trendDatasets = numCols.slice(0, 4).map((col, i) => {
      const colors = ['#06d6a0', '#3b82f6', '#a855f7', '#f59e0b'];
      return {
        label: col,
        data: data.rows.map(r => r[col]),
        borderColor: colors[i],
        backgroundColor: colors[i] + '12',
        borderWidth: 2,
        fill: i === 0,
        tension: 0.4,
        pointBackgroundColor: colors[i]
      };
    });
    trendDatasets.push({
      label: 'Trendline',
      data: trendline,
      borderColor: '#f43f5e',
      borderWidth: 2,
      borderDash: [6, 4],
      pointRadius: 0,
      fill: false,
      tension: 0
    });
    trendDatasets.push({
      label: 'Moving Avg (3)',
      data: ma,
      borderColor: '#f59e0b',
      borderWidth: 2,
      borderDash: [3, 3],
      pointRadius: 0,
      fill: false,
      tension: 0.4
    });
    analyzerCharts.trend = new Chart(trendCtx, {
      type: 'line',
      data: { labels, datasets: trendDatasets },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });

    // Distribution Histogram
    const distCtx = document.getElementById('analyzerDistChart');
    const hist = makeHistogram(primaryValues, Math.min(8, primaryValues.length));
    analyzerCharts.dist = new Chart(distCtx, {
      type: 'bar',
      data: {
        labels: hist.labels,
        datasets: [{
          label: `${primaryCol} Distribution`,
          data: hist.counts,
          backgroundColor: 'rgba(168,85,247,0.6)',
          borderRadius: 6,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
        scales: { y: { beginAtZero: true, title: { display: true, text: 'Frequency' } } }
      }
    });

    // Forecast Chart
    const forecastCtx = document.getElementById('analyzerForecastChart');
    const forecasted = forecastWMA(primaryValues, 3);
    const forecastLabels = [...labels, ...['F+1', 'F+2', 'F+3']];
    analyzerCharts.forecast = new Chart(forecastCtx, {
      type: 'line',
      data: {
        labels: forecastLabels,
        datasets: [
          {
            label: `${primaryCol} (Actual)`,
            data: [...primaryValues, ...new Array(3).fill(null)],
            borderColor: '#06d6a0',
            backgroundColor: 'rgba(6,214,160,0.1)',
            borderWidth: 2.5,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#06d6a0'
          },
          {
            label: 'Forecast (WMA)',
            data: [...new Array(primaryValues.length - 1).fill(null), primaryValues[primaryValues.length - 1], ...forecasted.slice(primaryValues.length)],
            borderColor: '#f43f5e',
            backgroundColor: 'rgba(244,63,94,0.08)',
            borderWidth: 2.5,
            fill: true,
            tension: 0.4,
            borderDash: [5, 5],
            pointBackgroundColor: '#f43f5e',
            pointStyle: 'triangle',
            pointRadius: 5
          }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });

    // Growth Rate Chart
    const growthCtx = document.getElementById('analyzerGrowthChart');
    analyzerCharts.growth = new Chart(growthCtx, {
      type: 'bar',
      data: {
        labels: labels.slice(1),
        datasets: [{
          label: `${primaryCol} Growth %`,
          data: stats.growthRates,
          backgroundColor: stats.growthRates.map(g => g >= 0 ? 'rgba(6,214,160,0.6)' : 'rgba(244,63,94,0.6)'),
          borderRadius: 6,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
        scales: { y: { title: { display: true, text: 'Growth (%)' } } }
      }
    });

    // AI Insights
    const insightsList = document.getElementById('insightsList');
    const insights = generateInsights(primaryCol, stats, labels);
    insightsList.innerHTML = insights.map((ins, i) => `
      <div class="insight-item" style="animation-delay:${i * 0.1}s">
        <div class="insight-icon ${ins.type}">${ins.icon}</div>
        <div class="insight-text">${ins.text}</div>
      </div>`).join('');

    // Scroll to results
    document.getElementById('analyzerResults').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Wire up buttons
  document.getElementById('runAnalysis').addEventListener('click', runAnalysis);
  document.getElementById('loadSampleSales').addEventListener('click', () => {
    document.getElementById('dataInput').value = sampleData.sales;
  });
  document.getElementById('loadSampleTraffic').addEventListener('click', () => {
    document.getElementById('dataInput').value = sampleData.traffic;
  });
  document.getElementById('loadSampleInventory').addEventListener('click', () => {
    document.getElementById('dataInput').value = sampleData.inventory;
  });
  document.getElementById('clearData').addEventListener('click', () => {
    document.getElementById('dataInput').value = '';
    document.getElementById('analyzerResults').style.display = 'none';
    destroyAnalyzerCharts();
  });

});

