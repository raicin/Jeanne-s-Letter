/* ==========================================================================
   Cozy & Romantic Digital Love Letter - JavaScript Interactive Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // Configuration & Constants
  // ==========================================
  const CORRECT_PASSCODE = '0608';
  let enteredPasscode = '';

  // ==========================================
  // Music & Lyrics Configuration (In-Code Setup)
  // Edit these values directly here!
  // ==========================================
  const AUDIO_FILE_PATH = 'assets/audio/Olivia Rodrigo - honeybee.mp3'; // Path to your song file

  // Paste your LRC format lyrics inside the backticks below:
  const LRC_LYRICS = `[00:07.64]So I guess that it's true
[00:11.08]Time can heal even the worst of wounds
[00:14.90]And the cliches I knew
[00:18.22]Seemed so commonplace when I saw you
[00:21.97]Let's just walk in the dark
[00:25.46]Hop the fence in the park
[00:29.01]Baby boy honeybee
[00:32.56]God I love the way you look at me
[00:37.18]And it's too hard to describe this
[00:40.97]In a way that feels honest
[00:44.56]But even when I'm quiet
[00:48.40]I love you baby I promise
[00:51.78]And I hope I never see
[00:54.51]What your face looks like going
[00:59.18]A face I swear that I could
[01:02.31]Spend my whole life knowing
[01:05.01]Here's to hoping
[01:10.89]Pick me up walk me home
[01:14.29]And it feels like God threw me a bone
[01:17.88]Sticky sweet tangerine
[01:21.37]Would you sit and keep me company?
[01:25.12]In the dark I'm not scared
[01:28.53]I just reach and you're right there
[01:32.13]Shooting stars racing cars
[01:35.74]Everything I own just feels like ours
[01:40.81]It's too hard to describe this
[01:44.21]In a way that feels honest
[01:47.74]But even when I'm quiet
[01:51.64]I love you baby I promise
[01:55.04]And I hope I never see
[01:57.63]What your face looks like going
[02:02.37]A face I swear that I could
[02:05.32]Spend my whole life knowing
[02:08.32]Here's to hoping
[02:42.27]I hope I never see
[02:44.89]What your face looks like going
[02:49.57]A face I swear that I could
[02:52.45]Spend my whole life knowing
[02:55.60]Here's to hoping
[03:04.11]It's too hard to describe this
[03:07.63]In a way that feels honest
[03:11.30]But even when I'm quiet
[03:17.18]I promise
[03:18.51]And I hope I never see
[03:21.22]What your face looks like going
[03:26.03]A face I swear that I could
[03:29.00]Spend my whole life knowing
[03:31.90]Here's to hoping
[03:34.79]`;

  // Element selections
  const lockScreen = document.getElementById('lock-screen');
  const mainContent = document.getElementById('main-content');
  const lockSvg = document.querySelector('.lock-svg');
  const passcodeDotsContainer = document.querySelector('.passcode-dots');
  const passcodeDots = document.querySelectorAll('.passcode-dots .dot');
  const keypadButtons = document.querySelectorAll('.key-btn');

  const envelope = document.getElementById('love-envelope');
  const envelopeFlap = document.getElementById('envelope-flap');
  const envelopeTipText = document.getElementById('envelope-tip-text');
  const downloadPdfBtn = document.getElementById('download-pdf-btn');
  const letterSheet = document.getElementById('love-letter');

  const heartContainer = document.getElementById('heart-container');

  const cameraTrigger = document.getElementById('camera-trigger');
  const photoModal = document.getElementById('photo-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalOverlayClose = document.getElementById('modal-overlay-close');

  // ==========================================
  // 8. Floating Heart Particles Generator
  // ==========================================
  function spawnHeart(x, y, count = 1) {
    for (let i = 0; i < count; i++) {
      const heart = document.createElement('div');
      heart.className = 'heart-particle';
      heart.innerHTML = '❤️';

      // Randomize sizes and horizontal movements
      const size = Math.random() * 1.5 + 0.8; // rem
      heart.style.fontSize = `${size}rem`;

      // Position
      if (x !== undefined && y !== undefined) {
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        // Move from current location instead of bottom
        heart.style.bottom = 'auto';
        heart.style.animation = 'floatUp 4s ease-out forwards';
      } else {
        // Random bottom position
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.bottom = '-20px';
      }

      // Random delay and duration
      const duration = Math.random() * 3 + 3; // 3s to 6s
      heart.style.animationDuration = `${duration}s`;

      // Horizontal swing
      const swing = (Math.random() - 0.5) * 60; // px swing
      heart.style.setProperty('--swing-x', `${swing}px`);

      heartContainer.appendChild(heart);

      // Clean up DOM after animation completes
      setTimeout(() => {
        heart.remove();
      }, duration * 1000);
    }
  }

  // Click-to-spawn-hearts effect on the page
  document.addEventListener('click', (e) => {
    // Avoid triggering when clicking buttons or interactive elements to prevent UI clutter
    if (e.target.tagName !== 'BUTTON' && !e.target.closest('.keypad') && !e.target.closest('.close-modal-btn')) {
      spawnHeart(e.clientX, e.clientY, 3);
    }
  });

  // Spawn periodic romantic background hearts
  setInterval(() => {
    // Only spawn background hearts if lock screen is unlocked to conserve performance initially
    if (!lockScreen.classList.contains('active')) {
      spawnHeart();
    }
  }, 1200);

  // Mouse and Touch Trailing Hearts
  function spawnTrailHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'trail-heart';
    heart.innerHTML = '❤️';

    // Randomize size (small hearts)
    const size = Math.random() * 0.3 + 0.5; // 0.5rem to 0.8rem
    heart.style.fontSize = `${size}rem`;

    // Position at viewport coordinates
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;

    // Random drift and rotation
    const tx = (Math.random() - 0.5) * 35; // -17.5px to 17.5px drift
    const rot = (Math.random() - 0.5) * 60; // -30deg to 30deg rotation
    heart.style.setProperty('--tx', `${tx}px`);
    heart.style.setProperty('--rot', `${rot}deg`);

    heartContainer.appendChild(heart);

    // Clean up DOM after animation completes (1 second)
    setTimeout(() => {
      heart.remove();
    }, 1000);
  }

  let lastX = 0;
  let lastY = 0;
  const spawnDistance = 40; // Spawn a heart every 40 pixels of movement

  document.addEventListener('mousemove', (e) => {
    const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
    if (dist >= spawnDistance) {
      spawnTrailHeart(e.clientX, e.clientY);
      lastX = e.clientX;
      lastY = e.clientY;
    }
  });

  document.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    const dist = Math.hypot(touch.clientX - lastX, touch.clientY - lastY);
    if (dist >= spawnDistance) {
      spawnTrailHeart(touch.clientX, touch.clientY);
      lastX = touch.clientX;
      lastY = touch.clientY;
    }
  }, { passive: true });

  // ==========================================
  // 1. Passcode Lock Screen Logic
  // ==========================================
  keypadButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-val');

      if (val === 'clear') {
        clearPasscode();
      } else if (val === 'backspace') {
        backspacePasscode();
      } else {
        if (enteredPasscode.length < 4) {
          enteredPasscode += val;
          updateDots();

          if (enteredPasscode.length === 4) {
            // Short delay to let the dot activate visual animation
            setTimeout(checkPasscode, 250);
          }
        }
      }
    });
  });

  // Keyboard support for convenience
  document.addEventListener('keydown', (e) => {
    if (!lockScreen.classList.contains('active')) return;

    if (e.key >= '0' && e.key <= '9') {
      if (enteredPasscode.length < 4) {
        enteredPasscode += e.key;
        updateDots();
        if (enteredPasscode.length === 4) {
          setTimeout(checkPasscode, 250);
        }
      }
    } else if (e.key === 'Backspace') {
      backspacePasscode();
    } else if (e.key === 'Escape') {
      clearPasscode();
    }
  });

  function updateDots() {
    passcodeDots.forEach((dot, idx) => {
      if (idx < enteredPasscode.length) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function clearPasscode() {
    enteredPasscode = '';
    updateDots();
  }

  function backspacePasscode() {
    enteredPasscode = enteredPasscode.slice(0, -1);
    updateDots();
  }

  function checkPasscode() {
    if (enteredPasscode === CORRECT_PASSCODE) {
      // 1. Unlocked Animation
      lockSvg.classList.add('open');

      setTimeout(() => {
        lockScreen.classList.remove('active');
        lockScreen.classList.add('unlocked');

        // 2. Reveal main layout
        mainContent.classList.add('revealed');

        // 3. Heart Explosion celebration
        for (let i = 0; i < 25; i++) {
          setTimeout(spawnHeart, i * 40);
        }
      }, 600);

    } else {
      // Shaking animation for incorrect passcode
      passcodeDotsContainer.classList.add('shake');
      passcodeDots.forEach(dot => dot.classList.add('error'));

      // Haptic/visual error feedback timeout
      setTimeout(() => {
        passcodeDotsContainer.classList.remove('shake');
        passcodeDots.forEach(dot => dot.classList.remove('error'));
        clearPasscode();
      }, 600);
    }
  }

  // ==========================================
  // Story Steps Navigation System
  // ==========================================
  let currentStepIndex = 1;
  const globalBackBtn = document.getElementById('global-back-btn');

  if (globalBackBtn) {
    globalBackBtn.addEventListener('click', () => {
      if (currentStepIndex > 1) {
        goToStep(currentStepIndex - 1);
      }
    });
  }

  const nextStepButtons = document.querySelectorAll('.next-step-btn');
  nextStepButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const nextStepNum = btn.getAttribute('data-next');
      goToStep(nextStepNum);
    });
  });

  function goToStep(nextStepNum) {
    const nextStepIdx = parseInt(nextStepNum, 10);
    const currentStepEl = document.querySelector('.story-step.active');
    const nextStepEl = document.getElementById(`step-${nextStepNum}`);

    if (!currentStepEl || !nextStepEl) return;

    currentStepIndex = nextStepIdx;
    if (globalBackBtn) {
      if (currentStepIndex > 1) {
        globalBackBtn.style.display = 'flex';
      } else {
        globalBackBtn.style.display = 'none';
      }
    }

    // Hide the "A Song For You" button if going to step 4
    const step3Nav = document.getElementById('step-3-nav');
    if (step3Nav) {
      if (nextStepIdx === 4) {
        step3Nav.style.display = 'none';
      } else if (nextStepIdx === 3) {
        step3Nav.style.display = 'flex';
      }
    }

    // Play heart burst on transition click
    spawnHeart(window.innerWidth / 2, window.innerHeight / 2, 5);

    // Add exiting class to current step
    currentStepEl.classList.add('exiting');

    setTimeout(() => {
      currentStepEl.classList.remove('active', 'exiting');

      // Setup and activate next step
      nextStepEl.classList.add('active', 'entering');

      // Remove entering class after animation completes
      setTimeout(() => {
        nextStepEl.classList.remove('entering');
      }, 600);

      // Scroll smoothly to top of main content to make sure they see everything
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 400); // matches transition duration
  }

  // ==========================================
  // 3. Interactive Envelope (Drag/Touch/Click)
  // ==========================================
  let isDraggingFlap = false;
  let startY = 0;
  let flapHeight = 0;
  let envelopeOpened = false;

  // Touch & Mouse Drag handlers
  envelopeFlap.addEventListener('mousedown', startDragFlap);
  envelopeFlap.addEventListener('touchstart', startDragFlap, { passive: true });

  document.addEventListener('mousemove', dragFlap);
  document.addEventListener('touchmove', dragFlap, { passive: false });

  document.addEventListener('mouseup', endDragFlap);
  document.addEventListener('touchend', endDragFlap);

  // Enable direct clicks for backup/accessibility
  envelopeFlap.addEventListener('click', (e) => {
    if (!envelopeOpened) {
      openEnvelope();
    }
  });

  function startDragFlap(e) {
    if (envelopeOpened) return;
    isDraggingFlap = true;
    startY = e.clientY || e.touches[0].clientY;
    flapHeight = envelopeFlap.offsetHeight;

    // Soft press feedback scale
    envelope.style.transform = 'scale(0.98)';
  }

  function dragFlap(e) {
    if (!isDraggingFlap || envelopeOpened) return;

    // Prevent default scroll on touch
    if (e.cancelable) e.preventDefault();

    const currentY = e.clientY || e.touches[0].clientY;
    const dragDistance = startY - currentY; // UPWARD drag Y decreases

    if (dragDistance > 30) {
      // Map drag distance to rotation (0 to 180 degrees)
      const rotation = Math.min(180, (dragDistance / 120) * 180);
      envelopeFlap.style.transform = `rotateX(${rotation}deg)`;

      // Once rotation exceeds 130 degrees, trigger completion
      if (rotation >= 130) {
        openEnvelope();
      }
    }
  }

  function endDragFlap() {
    if (!isDraggingFlap) return;
    isDraggingFlap = false;
    envelope.style.transform = '';

    if (!envelopeOpened) {
      // Snap back if not fully pulled
      envelopeFlap.style.transform = '';
    }
  }

  function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    isDraggingFlap = false;

    envelope.style.transform = '';
    envelopeFlap.style.transform = 'rotateX(180deg)';
    envelope.classList.add('open');

    envelopeTipText.style.opacity = '0';
    setTimeout(() => {
      envelopeTipText.style.display = 'none';
    }, 500);

    // Spawn hearts shooting out of the envelope
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        const envelopeRect = envelope.getBoundingClientRect();
        const randX = envelopeRect.left + (envelopeRect.width / 2) + (Math.random() - 0.5) * 80;
        const randY = envelopeRect.top + 20;
        spawnHeart(randX, randY, 1);
      }, i * 60);
    }

    // Enable PDF download and reveal next step button after the overlay animation finishes (2.2s total time)
    setTimeout(() => {
      downloadPdfBtn.classList.remove('disabled');
      downloadPdfBtn.removeAttribute('disabled');

      const step2Nav = document.getElementById('step-2-nav');
      if (step2Nav) {
        step2Nav.style.display = 'flex';
        // Smooth scroll to next step button to guide the user
        step2Nav.scrollIntoView({ behavior: 'smooth' });
      }
    }, 2200);
  }

  // ==========================================
  // 4. Download Letter as PDF
  // ==========================================
  downloadPdfBtn.addEventListener('click', () => {
    if (downloadPdfBtn.classList.contains('disabled')) return;

    downloadPdfBtn.innerText = 'Opening PDF... ⏳';

    // Grab the current letter text from the DOM
    const greeting = document.getElementById('dynamic-greeting').innerText;
    const bodyEl = document.getElementById('dynamic-letter-body');
    const bodyParagraphs = Array.from(bodyEl.querySelectorAll('p')).map(p => `<p>${p.innerText}</p>`).join('');
    const closing = document.getElementById('dynamic-closing').innerText;
    const signature = document.getElementById('dynamic-signature').innerText;
    const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    // Build a clean, beautiful printable HTML document
    const printContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Love Letter</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    @page { size: letter portrait; margin: 1.2in 1.2in 1.2in 1.2in; }
    body {
      font-family: 'Playfair Display', Georgia, serif;
      background: #fff;
      color: #2d1b1b;
      font-size: 13pt;
      line-height: 1.9;
    }
    .letter-date {
      font-family: 'Caveat', cursive;
      font-size: 13pt;
      color: #9b3a4a;
      text-align: right;
      margin-bottom: 2rem;
    }
    .letter-greeting {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 18pt;
      font-style: italic;
      color: #7a1e2e;
      margin-bottom: 1.5rem;
      border-bottom: 1px solid #f0c8cf;
      padding-bottom: 0.75rem;
    }
    .letter-body p {
      margin-bottom: 1rem;
      text-align: justify;
    }
    .letter-closing {
      font-family: 'Caveat', cursive;
      font-size: 15pt;
      color: #9b3a4a;
      margin-top: 2rem;
      margin-bottom: 0.25rem;
    }
    .letter-signature {
      font-family: 'Caveat', cursive;
      font-size: 22pt;
      font-weight: 700;
      color: #7a1e2e;
    }
    .letter-heart {
      text-align: center;
      font-size: 18pt;
      margin-top: 2.5rem;
      color: #c03d4b;
    }
  </style>
</head>
<body>
  <p class="letter-date">${today}</p>
  <h2 class="letter-greeting">${greeting}</h2>
  <div class="letter-body">${bodyParagraphs}</div>
  <p class="letter-closing">${closing}</p>
  <p class="letter-signature">${signature}</p>
  <p class="letter-heart">❤️</p>
</body>
</html>`;

    // Open in a new print window
    const printWindow = window.open('', '_blank', 'width=850,height=1000');
    if (!printWindow) {
      alert('Please allow pop-ups for this page to download the PDF.');
      downloadPdfBtn.innerHTML = '<span>📄 Download Letter as PDF</span>';
      return;
    }

    printWindow.document.open();
    printWindow.document.write(printContent);
    printWindow.document.close();

    // Wait for fonts to load, then trigger print dialog
    printWindow.addEventListener('load', () => {
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
      }, 800);
    });

    downloadPdfBtn.innerHTML = '<span>📄 Download Letter as PDF</span>';
  });

  // ==========================================
  // 5. Surprise Photo Modal & Scratching Logic
  // ==========================================
  let isPhotoScratchInitialized = false;

  cameraTrigger.addEventListener('click', () => {
    if (!isPhotoScratchInitialized) {
      initScratchCard(
        'scratch-canvas',
        'surprise-img-el',
        'photo-scratch-container',
        'download-photo-btn',
        'scratch-tip-1'
      );
      isPhotoScratchInitialized = true;
    }

    photoModal.classList.add('active');
  });

  // Modal Closures
  function closeModal() {
    photoModal.classList.remove('active');
  }

  closeModalBtn.addEventListener('click', closeModal);
  modalOverlayClose.addEventListener('click', closeModal);

  // Esc key closure
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && photoModal.classList.contains('active')) {
      closeModal();
    }
  });

  // ==========================================
  // Generic Scratch Card Engine
  // ==========================================
  function initScratchCard(canvasId, imgId, containerId, downloadBtnId, tipId) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const img = document.getElementById(imgId);
    const container = document.getElementById(containerId);
    const downloadBtn = document.getElementById(downloadBtnId);
    const tip = document.getElementById(tipId);

    let isDrawing = false;
    let isRevealed = false;

    // 1. Establish proportions according to the rendered Image dimensions
    const setupCanvas = () => {
      // Hardcode coordinate dimensions to prevent 0x0 instantly-revealing bug if layout isn't calculated yet
      const width = 320;
      const height = 400;

      canvas.width = width;
      canvas.height = height;

      // Draw Cover Overlay: Blush pastel color
      ctx.fillStyle = '#f7d3d7'; // Blush color
      ctx.fillRect(0, 0, width, height);

      // Paint romantic details on overlay
      ctx.fillStyle = '#c03d4b';
      ctx.font = 'bold 20px Outfit, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillText('Scratch here! 💖', width / 2, height / 2 - 10);

      ctx.fillStyle = 'rgba(192, 61, 75, 0.4)';
      ctx.font = '13px Inter, sans-serif';
      ctx.fillText('reveal with love', width / 2, height / 2 + 15);
    };

    // Ensure canvas is drawn immediately since we use fixed dimensions
    setupCanvas();

    // 2. Painting controls
    const getCoordinates = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);

      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;

      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY
      };
    };

    const startDrawing = (e) => {
      if (isRevealed) return;
      isDrawing = true;

      // Remove text instruction on first drag
      if (tip) {
        tip.style.opacity = '0';
        setTimeout(() => tip.style.display = 'none', 300);
      }

      scratch(e);
    };

    const scratch = (e) => {
      if (!isDrawing || isRevealed) return;

      const { x, y } = getCoordinates(e);

      // Setup composting mask
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      // Throttle checking percentage for performance
      checkPercentageThrottled();
    };

    const stopDrawing = () => {
      isDrawing = false;
    };

    // Event Bindings
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('touchstart', startDrawing, { passive: true });

    canvas.addEventListener('mousemove', scratch);
    canvas.addEventListener('touchmove', scratch, { passive: true });

    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('touchend', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);

    // 3. Clear progress verification
    let throttleTimeout = null;
    const checkPercentageThrottled = () => {
      if (throttleTimeout) return;

      throttleTimeout = setTimeout(() => {
        throttleTimeout = null;
        calculateScratchedPercentage();
      }, 150); // 150ms throttle check
    };

    const calculateScratchedPercentage = () => {
      if (isRevealed) return;

      const width = canvas.width;
      const height = canvas.height;
      const imageData = ctx.getImageData(0, 0, width, height);
      const pixels = imageData.data;
      const totalPixels = pixels.length / 4;

      let transparentPixels = 0;

      // Check every 4th pixel for faster calculation
      for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] < 128) {
          transparentPixels++;
        }
      }

      const percentage = (transparentPixels / (totalPixels / 4)) * 100;

      if (percentage >= 60) {
        revealPhoto();
      }
    };

    const revealPhoto = () => {
      isRevealed = true;
      canvas.classList.add('fade-out');
      setTimeout(() => canvas.style.display = 'none', 500);

      // Set download link for photo 1
      if (downloadBtn) {
        downloadBtn.setAttribute('href', img.src);
      }

      // Reveal next arrow if this is the first photo
      if (canvasId === 'scratch-canvas') {
        const action1 = document.getElementById('action-1-container');
        if (action1) action1.style.display = 'flex';

        const step3Nav = document.getElementById('step-3-nav');
        if (step3Nav) step3Nav.style.display = 'flex';
      }

      // Play particle animations
      const containerRect = container.getBoundingClientRect();
      const centerX = containerRect.left + containerRect.width / 2;
      const centerY = containerRect.top + containerRect.height / 2;

      for (let i = 0; i < 20; i++) {
        setTimeout(() => {
          spawnHeart(
            centerX + (Math.random() - 0.5) * 120,
            centerY + (Math.random() - 0.5) * 120,
            1
          );
        }, i * 50);
      }
    };
  }

  // ==========================================
  // 7. Admin & Firebase Logic
  // ==========================================
  const adminTrigger = document.getElementById('admin-trigger');
  const adminModal = document.getElementById('admin-modal');
  const closeAdminBtn = document.getElementById('close-admin-btn');
  const adminOverlayClose = document.getElementById('admin-overlay-close');
  const adminSaveBtn = document.getElementById('admin-save-btn');
  const adminStatus = document.getElementById('admin-status');

  if (adminTrigger) {
    adminTrigger.addEventListener('click', () => {
      // Pre-fill the form with current values if they exist
      const currentGreeting = document.getElementById('dynamic-greeting').innerText;
      
      // For body, join paragraphs with newlines
      const bodyParas = Array.from(document.querySelectorAll('#dynamic-letter-body p')).map(p => p.innerText);
      const currentBody = bodyParas.join('\n');
      
      const currentClosing = document.getElementById('dynamic-closing').innerText;
      const currentSignature = document.getElementById('dynamic-signature').innerText;
      
      document.getElementById('admin-greeting').value = currentGreeting || '';
      document.getElementById('admin-body').value = currentBody || '';
      document.getElementById('admin-closing').value = currentClosing || '';
      document.getElementById('admin-signature').value = currentSignature || '';

      if (adminModal) adminModal.classList.add('active');
    });
  }

  function closeAdminModal() {
    if (adminModal) adminModal.classList.remove('active');
  }

  if (closeAdminBtn) closeAdminBtn.addEventListener('click', closeAdminModal);
  if (adminOverlayClose) adminOverlayClose.addEventListener('click', closeAdminModal);

  // Parse LRC lyrics
  function parseLRC(lrcText) {
    const lines = lrcText.split('\n');
    const parsed = [];
    const timeRegex = /\[(\d{2}):(\d{2}\.\d{2,})\]/;

    for (let line of lines) {
      const match = timeRegex.exec(line);
      if (match) {
        const minutes = parseInt(match[1]);
        const seconds = parseFloat(match[2]);
        const text = line.replace(timeRegex, '').trim();
        parsed.push({
          time: minutes * 60 + seconds,
          text: text || '🎵'
        });
      }
    }
    return parsed;
  }

  let currentLyrics = parseLRC(LRC_LYRICS);

  // Helper to encode/decode UTF-8 string to base64 safely
  function utf8_to_b64(str) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }

  // Helper to decode Base64 safely
  function b64_to_utf8(str) {
    try {
      return decodeURIComponent(escape(window.atob(str)));
    } catch (e) {
      return window.atob(str);
    }
  }

  // Helper to compress an image file to a base64 string
  function compressImage(file, targetWidth, targetHeight) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          if (targetWidth && targetHeight) {
            // Force exact dimensions (cover cropping to prevent stretching)
            canvas.width = targetWidth;
            canvas.height = targetHeight;
            const ctx = canvas.getContext('2d');
            
            const targetRatio = targetWidth / targetHeight;
            const imgRatio = width / height;
            let srcX = 0, srcY = 0, srcWidth = width, srcHeight = height;

            if (imgRatio > targetRatio) {
              // Image is wider than target ratio
              srcWidth = height * targetRatio;
              srcX = (width - srcWidth) / 2;
            } else if (imgRatio < targetRatio) {
              // Image is taller than target ratio
              srcHeight = width / targetRatio;
              srcY = (height - srcHeight) / 2;
            }

            ctx.drawImage(img, srcX, srcY, srcWidth, srcHeight, 0, 0, targetWidth, targetHeight);
          } else {
            // Resize within a max bounding box of 1080px (for Photo 1)
            const MAX_SIZE = 1080;
            if (width > height) {
              if (width > MAX_SIZE) {
                height *= MAX_SIZE / width;
                width = MAX_SIZE;
              }
            } else {
              if (height > MAX_SIZE) {
                width *= MAX_SIZE / height;
                height = MAX_SIZE;
              }
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
          }

          // Compress to JPEG with 1.0 quality (maximum quality to prevent loss)
          const compressedBase64 = canvas.toDataURL('image/jpeg', 1.0);
          resolve(compressedBase64);
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  }

  // Helper to generate the database-free link (text & photos only)
  function generateFallbackLink(data) {
    const fallbackData = {
      g: data.greeting || '',
      b: data.body || '',
      c: data.closing || '',
      s: data.signature || '',
      p1: data.photo1Url || data.p1 || null
    };
    const encoded = utf8_to_b64(JSON.stringify(fallbackData));
    return window.location.href.split('?')[0] + `?d=${encoded}`;
  }

  // Helper to apply custom letter data to the UI
  function applyLetterData(data) {
    if (data.greeting || data.g) {
      document.getElementById('dynamic-greeting').innerText = data.greeting || data.g;
    }
    const bodyText = data.body || data.b;
    if (bodyText) {
      const bodyHtml = bodyText.split('\n').map(p => p.trim() ? `<p>${p}</p>` : '').join('');
      document.getElementById('dynamic-letter-body').innerHTML = bodyHtml;
    }
    const closingText = data.closing || data.c;
    if (closingText !== undefined) {
      document.getElementById('dynamic-closing').innerText = closingText;
    }
    const signatureText = data.signature || data.s;
    if (signatureText !== undefined) {
      document.getElementById('dynamic-signature').innerText = signatureText;
    }
    const p1 = data.photo1Url || data.p1;
    if (p1) {
      document.getElementById('surprise-img-el').src = p1;
    }
  }

  // Handle Save to Cloud Database
  if (adminSaveBtn) {
    adminSaveBtn.addEventListener('click', async () => {
      const adminFallbackBtn = document.getElementById('admin-fallback-btn');

      adminSaveBtn.disabled = true;
      if (adminFallbackBtn) adminFallbackBtn.disabled = true;

      adminSaveBtn.innerText = 'Saving to Database... ⏳';
      adminStatus.innerText = '';
      adminStatus.style.color = 'var(--primary-text)';

      const linkContainer = document.getElementById('admin-link-container');
      const successSection = document.getElementById('admin-link-success-section');
      const fallbackSection = document.getElementById('admin-link-fallback-section');
      const generatedLink = document.getElementById('admin-generated-link');
      const fallbackLink = document.getElementById('admin-fallback-link');

      if (linkContainer) linkContainer.style.display = 'none';

      const urlParams = new URLSearchParams(window.location.search);
      let id = urlParams.get('id');

      try {
        const greeting = document.getElementById('admin-greeting').value;
        const bodyText = document.getElementById('admin-body').value;
        const closing = document.getElementById('admin-closing').value;
        const signature = document.getElementById('admin-signature').value;

        const filePhoto1 = document.getElementById('admin-photo1').files[0];

        // Ensure Supabase is initialized
        if (typeof supabaseClient === 'undefined') {
          throw new Error('Supabase is not configured! Please update supabase-config.js');
        }

        if (!id) {
          id = crypto.randomUUID();
        }

        const data = {
          greeting: greeting || 'My Dearest Love,',
          body: bodyText,
          closing: closing || 'With all my love and a million hugs,',
          signature: signature || 'Yours ❤️',
          photo1Url: null
        };

        // Handle Photo 1: upload as a real file to Supabase Storage (fast, no size limits)
        const currentSrc1 = document.getElementById('surprise-img-el').src;
        if (filePhoto1) {
          adminStatus.innerText = 'Uploading photo... 📷 (please wait)';
          const fileExt = filePhoto1.name.split('.').pop().toLowerCase();
          const fileName = `photo1_${id}.${fileExt}`;

          const { error: uploadError } = await supabaseClient.storage
            .from('Photos')
            .upload(fileName, filePhoto1, { upsert: true, contentType: filePhoto1.type });

          if (uploadError) throw new Error('Photo upload failed: ' + uploadError.message);

          const { data: publicUrlData } = supabaseClient.storage
            .from('Photos')
            .getPublicUrl(fileName);

          data.photo1Url = publicUrlData.publicUrl;
        } else if (currentSrc1 && !currentSrc1.includes('assets/images/surprise_photo.png')) {
          data.photo1Url = currentSrc1;
        }

        adminStatus.innerText = 'Saving to database...';

        // Save letter data to Supabase (maps camelCase JS fields to snake_case DB columns)
        const { error: dbError } = await supabaseClient
          .from('letters')
          .upsert({
            id,
            greeting: data.greeting,
            body: data.body,
            closing: data.closing,
            signature: data.signature,
            photo1_url: data.photo1Url
          });

        if (dbError) throw new Error(dbError.message);

        adminStatus.innerText = 'Success!';
        adminStatus.style.color = '#28a745';

        const finalUrl = window.location.href.split('?')[0] + `?id=${id}`;
        const finalFallbackUrl = generateFallbackLink(data);

        if (generatedLink) generatedLink.value = finalUrl;
        if (fallbackLink) fallbackLink.value = finalFallbackUrl;

        if (successSection) successSection.style.display = 'block';
        if (fallbackSection) fallbackSection.style.display = 'block';
        if (linkContainer) linkContainer.style.display = 'block';

        const previewBtn = document.getElementById('admin-preview-btn');
        if (previewBtn) {
          previewBtn.onclick = () => {
            window.location.href = finalUrl;
          };
        }

      } catch (err) {
        console.error(err);

        // Generate the fallback link anyway so they are not blocked!
        const greeting = document.getElementById('admin-greeting').value;
        const bodyText = document.getElementById('admin-body').value;
        const closing = document.getElementById('admin-closing').value;
        const signature = document.getElementById('admin-signature').value;

        // Keep current custom photo URL if present (text-only fallback)
        let photo1Url = null;
        const currentSrc1 = document.getElementById('surprise-img-el').src;
        if (currentSrc1 && !currentSrc1.includes('assets/images/surprise_photo.png')) {
          photo1Url = currentSrc1;
        }

        const fallbackData = {
          greeting,
          body: bodyText,
          closing,
          signature,
          photo1Url
        };
        const finalFallbackUrl = generateFallbackLink(fallbackData);

        if (fallbackLink) fallbackLink.value = finalFallbackUrl;

        adminStatus.innerText = `⚠️ Cloud Save failed: ${err.message}. An Instant Link (text only) was generated below!`;
        adminStatus.style.color = '#b7791f';

        if (successSection) successSection.style.display = 'none';
        if (fallbackSection) fallbackSection.style.display = 'block';
        if (linkContainer) linkContainer.style.display = 'block';

        const previewBtn = document.getElementById('admin-preview-btn');
        if (previewBtn) {
          previewBtn.onclick = () => {
            window.location.href = finalFallbackUrl;
          };
        }
      } finally {
        adminSaveBtn.disabled = false;
        if (adminFallbackBtn) adminFallbackBtn.disabled = false;
        adminSaveBtn.innerText = '💾 Cloud Save (With Files)';
      }
    });
  }

  // Handle Instant Save (No Database / Database-Free)
  const adminFallbackBtn = document.getElementById('admin-fallback-btn');
  if (adminFallbackBtn) {
    adminFallbackBtn.addEventListener('click', () => {
      const greeting = document.getElementById('admin-greeting').value;
      const bodyText = document.getElementById('admin-body').value;
      const closing = document.getElementById('admin-closing').value;
      const signature = document.getElementById('admin-signature').value;

      const filePhoto1 = document.getElementById('admin-photo1').files[0];
      const filePhoto2 = document.getElementById('admin-photo2').files[0];

      if (filePhoto1 || filePhoto2) {
        if (!confirm("Note: Instant Save does not upload files to the database (only text is saved). To include custom photos, use 'Cloud Save'. Do you want to proceed with text-only Instant Save?")) {
          return;
        }
      }

      const data = {
        greeting: greeting || 'My Dearest Love,',
        body: bodyText,
        closing: closing || 'With all my love and a million hugs,',
        signature: signature || 'Yours ❤️'
      };

      // Keep current custom photo URLs if present
      const currentSrc1 = document.getElementById('surprise-img-el').src;
      if (currentSrc1 && !currentSrc1.includes('assets/images/surprise_photo.png')) {
        data.photo1Url = currentSrc1;
      }
      const currentSrc2 = document.getElementById('wallpaper-img-el').src;
      if (currentSrc2 && !currentSrc2.includes('assets/images/wallpaper_photo.png')) {
        data.photo2Url = currentSrc2;
      }

      const finalFallbackUrl = generateFallbackLink(data);

      const linkContainer = document.getElementById('admin-link-container');
      const successSection = document.getElementById('admin-link-success-section');
      const fallbackSection = document.getElementById('admin-link-fallback-section');
      const fallbackLink = document.getElementById('admin-fallback-link');

      if (fallbackLink) fallbackLink.value = finalFallbackUrl;

      adminStatus.innerText = 'Success! Instant link generated below.';
      adminStatus.style.color = '#28a745';

      if (successSection) successSection.style.display = 'none';
      if (fallbackSection) fallbackSection.style.display = 'block';
      if (linkContainer) linkContainer.style.display = 'block';

      const previewBtn = document.getElementById('admin-preview-btn');
      if (previewBtn) {
        previewBtn.onclick = () => {
          window.location.href = finalFallbackUrl;
        };
      }
    });
  }

  // Load Custom Data if ?id= or ?d= present
  async function loadCustomData() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    const d = urlParams.get('d');

    // Set the audio player file source from the code configuration constants
    const bgAudio = document.getElementById('bg-audio');
    if (bgAudio) {
      bgAudio.src = AUDIO_FILE_PATH;
    }

    // 1. Load URL encoded database-free data if present (takes precedence and is instant)
    if (d) {
      try {
        const decodedStr = b64_to_utf8(d);
        const data = JSON.parse(decodedStr);
        applyLetterData(data);
        return;
      } catch (e) {
        console.error("Error decoding URL data:", e);
      }
    }

    // 2. Load from Supabase if ID is present
    if (id && typeof supabaseClient !== 'undefined') {
      try {
        const { data: doc, error } = await supabaseClient
          .from('letters')
          .select('*')
          .eq('id', id)
          .single();

        if (!error && doc) {
          // Map snake_case DB columns back to camelCase for applyLetterData
          applyLetterData({
            greeting: doc.greeting,
            body: doc.body,
            closing: doc.closing,
            signature: doc.signature,
            photo1Url: doc.photo1_url
          });
        }
      } catch (e) {
        console.error('Error loading custom data:', e);
      }
    }
  }

  // ==========================================
  // 8. Music Player & Lyrics Sync
  // ==========================================
  const playPauseBtn = document.getElementById('play-pause-btn');
  const bgAudio = document.getElementById('bg-audio');
  const lyricsContainer = document.getElementById('lyrics-container');
  const playIcon = document.getElementById('play-icon');
  const pauseIcon = document.getElementById('pause-icon');
  const progressContainer = document.getElementById('progress-container');
  const progressBar = document.getElementById('progress-bar');
  const currentTimeLabel = document.getElementById('current-time');
  const durationTimeLabel = document.getElementById('duration-time');
  const vinylVideo = document.querySelector('.vinyl-video');
  let activeLyricIndex = -99;

  function renderLyrics() {
    if (!lyricsContainer || currentLyrics.length === 0) return;
    lyricsContainer.innerHTML = '';
    
    // Create the default placeholder element that tells them to play the music
    const placeholder = document.createElement('p');
    placeholder.className = 'lyric-line active';
    placeholder.id = 'lyric-placeholder';
    placeholder.innerText = 'Waiting for the music to start... 🎵';
    lyricsContainer.appendChild(placeholder);

    // Create the actual timing lyrics (positioned absolute and stacked on top, but hidden via opacity: 0)
    currentLyrics.forEach((lyric, idx) => {
      const p = document.createElement('p');
      p.className = 'lyric-line';
      p.id = `lyric-${idx}`;
      p.innerText = lyric.text;
      lyricsContainer.appendChild(p);
    });
  }

  if (playPauseBtn && bgAudio) {
    // Helper to format time in M:SS
    function formatTime(seconds) {
      if (isNaN(seconds) || seconds === Infinity) return "0:00";
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    playPauseBtn.addEventListener('click', () => {
      if (bgAudio.paused) {
        // Catch playback errors (e.g. no source file)
        let playPromise = bgAudio.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.warn("Audio play failed. Animation will still update.");
          });
        }
        if (vinylVideo) {
          let videoPromise = vinylVideo.play();
          if (videoPromise !== undefined) {
            videoPromise.catch(e => console.warn("Video play failed:", e));
          }
        }
        if (playIcon) playIcon.style.display = 'none';
        if (pauseIcon) pauseIcon.style.display = 'block';

        // Instantly transition the placeholder text from "Waiting..." to intro cue
        const placeholder = document.getElementById('lyric-placeholder');
        if (placeholder && activeLyricIndex < 0) {
          placeholder.innerText = '🎵 (Intro playing) 💖';
          placeholder.classList.add('active');
        }
      } else {
        bgAudio.pause();
        if (vinylVideo) vinylVideo.pause();
        if (playIcon) playIcon.style.display = 'block';
        if (pauseIcon) pauseIcon.style.display = 'none';
      }
    });

    bgAudio.addEventListener('ended', () => {
      if (vinylVideo) vinylVideo.pause();
      if (playIcon) playIcon.style.display = 'block';
      if (pauseIcon) pauseIcon.style.display = 'none';
      if (progressBar) progressBar.style.width = '0%';
      if (currentTimeLabel) currentTimeLabel.innerText = '0:00';
      
      // Reset lyrics display when song ends
      activeLyricIndex = -99;
      const placeholder = document.getElementById('lyric-placeholder');
      if (placeholder) {
        placeholder.innerText = 'Waiting for the music to start... 🎵';
        placeholder.classList.add('active');
      }
      currentLyrics.forEach((_, idx) => {
        const el = document.getElementById(`lyric-${idx}`);
        if (el) el.classList.remove('active');
      });
    });

    bgAudio.addEventListener('loadedmetadata', () => {
      if (durationTimeLabel) {
        durationTimeLabel.innerText = formatTime(bgAudio.duration);
      }
    });

    bgAudio.addEventListener('timeupdate', () => {
      const currentTime = bgAudio.currentTime;
      const duration = bgAudio.duration;

      // Update current time label
      if (currentTimeLabel) {
        currentTimeLabel.innerText = formatTime(currentTime);
      }

      // Fallback in case loadedmetadata fired before DOM bindings completed
      if (durationTimeLabel && duration && durationTimeLabel.innerText === '0:00') {
        durationTimeLabel.innerText = formatTime(duration);
      }

      // Update progress bar percentage
      if (progressBar && duration) {
        const pct = (currentTime / duration) * 100;
        progressBar.style.width = `${pct}%`;
      }

      // Lyrics sync logic
      if (currentLyrics.length === 0) return;

      // Find the active index based on current playback time
      let newIndex = -1;
      for (let i = 0; i < currentLyrics.length; i++) {
        if (currentTime >= currentLyrics[i].time) {
          newIndex = i;
        } else {
          break;
        }
      }

      // Manage the placeholder line states
      const placeholder = document.getElementById('lyric-placeholder');

      if (newIndex !== activeLyricIndex) {
        // Remove active class from previous lyric
        if (activeLyricIndex >= 0) {
          const oldEl = document.getElementById(`lyric-${activeLyricIndex}`);
          if (oldEl) oldEl.classList.remove('active');
        } else {
          // If transitioning from placeholder/intro
          if (placeholder) placeholder.classList.remove('active');
        }

        // Set the active index
        activeLyricIndex = newIndex;

        if (activeLyricIndex >= 0) {
          // Show the new active lyric line
          if (placeholder) placeholder.classList.remove('active');
          const newEl = document.getElementById(`lyric-${activeLyricIndex}`);
          if (newEl) {
            newEl.classList.add('active');
          }
        } else {
          // If we are playing but before the first timed lyric (instrumental intro)
          if (placeholder) {
            placeholder.innerText = '🎵 (Intro playing) 💖';
            placeholder.classList.add('active');
          }
        }
      }
    });

    // Tap or drag on progress bar to seek
    if (progressContainer) {
      progressContainer.addEventListener('click', (e) => {
        const duration = bgAudio.duration;
        if (!duration || isNaN(duration)) return;

        const rect = progressContainer.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        const clickPct = clickX / width;
        
        bgAudio.currentTime = clickPct * duration;
      });
    }
  }

  // Initialize default lyrics and load custom data on start
  renderLyrics();
  loadCustomData();

});
