/*
 * Controls: All projects rendered in the Selected Work deck and expanded modal.
 * Safe to edit: Add, remove, or update objects in window.PROJECTS.
 * Fields:
 *   name, tagline, description, tags[], useCase, metric, repoUrl, demoUrl, status ("shipped" | "in progress"), hue
 */

window.PROJECTS = [
  {
    name: 'Aegis Shield',
    tagline: 'Self-hosted LAN coding exam platform',
    description: 'A secure, self-hosted LAN coding examination platform built with a Spring Boot 3 backend, JavaFX 21 lockdown kiosk client, WebSocket STOMP brokers, and an isolated Docker judging engine.',
    tags: ['Spring Boot 3', 'JavaFX 21', 'Docker', 'WebSockets'],
    useCase: 'A college lab runs a proctored coding exam on its own network, with isolated Docker judging and no internet.',
    metric: '', // TODO(me): add a real number
    repoUrl: 'https://github.com/SoumyadeepXD/examplatform',
    demoUrl: '',
    status: 'shipped',
    hue: 230
  },
  {
    name: 'VAPA',
    tagline: 'Vision-assisted prosthetic arm',
    description: 'Multi-modal transradial robotic prosthetic combining two-site surface EMG, closed-loop force feedback, and RGB-D computer vision on NVIDIA Jetson Orin Nano and ESP32.',
    tags: ['Jetson Orin', 'ESP32', 'EMG', 'Computer Vision'],
    useCase: 'Vision suggests the grip and aperture, while your muscle signal stays in full control of closing the hand.',
    metric: '', // TODO(me): add a real number
    repoUrl: 'https://github.com/SoumyadeepXD/prosthetic',
    demoUrl: '',
    status: 'shipped',
    hue: 170
  },
  {
    name: 'Vyapar Gate',
    tagline: 'Local-AI agentic commerce gateway',
    description: 'A bounded, auditable multi-agent system that lets autonomous AI buyers discover merchant catalogs and request Razorpay purchases under deterministic spending rules, with zero external AI APIs.',
    tags: ['TypeScript', 'Local AI', 'Multi-Agent', 'Razorpay'],
    useCase: 'An AI buyer reasons over a merchant catalog locally while deterministic code gates every rupee.',
    metric: '', // TODO(me): add a real number
    repoUrl: 'https://github.com/SoumyadeepXD/VYAPAR_GATE',
    demoUrl: '',
    status: 'shipped',
    hue: 35
  },
  {
    name: 'SentixAI',
    tagline: 'Explainable sentiment & emotion analysis',
    description: 'End-to-end Explainable AI platform pairing BiLSTM + Attention and TextCNN models in PyTorch with Additive Attention, LIME, and Kernel SHAP explanations over FastAPI and Streamlit.',
    tags: ['PyTorch', 'FastAPI', 'BiLSTM', 'LIME / SHAP'],
    useCase: 'Paste text and inspect which exact words pushed the model toward each emotion.',
    metric: '', // TODO(me): add a real number
    repoUrl: 'https://github.com/SoumyadeepXD/SentixAIsharable',
    demoUrl: 'https://senxtixai.streamlit.app/',
    status: 'shipped',
    hue: 320
  },
  {
    name: 'TableQR',
    tagline: 'Multi-restaurant QR ordering & GST billing',
    description: 'Dine-in ordering and billing SaaS for Indian cafes and restaurants built with Next.js, TypeScript, and Supabase Realtime — featuring zero-login UPI ordering, live kitchen tickets, and sequential GST invoicing.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Realtime'],
    useCase: 'Scan a table QR, order with zero login, and send live tickets straight to the kitchen.',
    metric: '', // TODO(me): add a real number
    repoUrl: 'https://github.com/SoumyadeepXD/TableQR',
    demoUrl: '',
    status: 'shipped',
    hue: 265
  },
  {
    name: 'SentryPi',
    tagline: 'Autonomous AI surveillance on Raspberry Pi',
    description: 'Real-time surveillance monitor for Raspberry Pi powered by OpenCV and deep face-recognition embeddings, with a dark-glass web dashboard and instant Telegram intruder photo alerts.',
    tags: ['Python', 'OpenCV', 'Raspberry Pi', 'Telegram API'],
    useCase: 'An unrecognized face on your webcam triggers an instant Telegram snapshot alert.',
    metric: '', // TODO(me): add a real number
    repoUrl: 'https://github.com/SoumyadeepXD/securityrpi',
    demoUrl: '',
    status: 'shipped',
    hue: 195
  },
  {
    name: 'MEDIBOT',
    tagline: 'Symptom triage & first-aid assistant',
    description: 'NLP symptom-to-guidance and first-aid assistant using TF-IDF and Multinomial Naive Bayes with a red-flag safety layer, confidence scores, and downloadable PDF session reports.',
    tags: ['Python', 'scikit-learn', 'NLP', 'Streamlit'],
    useCase: 'Describe symptoms in plain English, screen out urgent red flags, and export a PDF summary.',
    metric: '', // TODO(me): add a real number
    repoUrl: 'https://github.com/SoumyadeepXD/medibotNXT.ai',
    demoUrl: '',
    status: 'shipped',
    hue: 145
  },
  {
    name: 'Meeting Intelligence',
    tagline: 'Live transcription and analysis',
    description: 'Real-time speech-to-text and post-call summarization pipeline. Streams audio over WebSockets to a FastAPI Whisper worker and surfaces key points as soon as the call ends.',
    tags: ['React', 'TypeScript', 'FastAPI', 'WebSockets', 'Whisper'],
    useCase: 'Join a call, watch the transcript appear live, and get the key points the moment it ends.',
    metric: 'About 92–95% transcription accuracy',
    repoUrl: 'https://github.com/SoumyadeepXD', // TODO(me): add exact repo URL for Meeting Intelligence
    demoUrl: '',
    status: 'in progress', // TODO(me): confirm status ('shipped' or 'in progress')
    hue: 285
  }
];
