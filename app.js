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

});
