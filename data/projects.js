/*
 * Controls: The list of projects shown in the Selected work section.
 * Safe to edit: Add, remove, or update objects in window.PROJECTS.
 */

window.PROJECTS = [
  {
    name: 'Aegis',
    tagline: 'Self-hosted coding exams on a local network',
    description: 'A local-network examination platform built for college labs without internet access. Distributes problem statements, isolates code execution, and collects submissions on a single LAN server.', // TODO: Replace with your real project description
    tags: ['Self-hosted', 'LAN', 'Coding exams'],
    useCase: 'A college lab runs a full coding exam on its own network, with no internet and no outside servers.',
    repoUrl: '#', // TODO: Replace with real GitHub repo URL
    demoUrl: '' // TODO: Add live demo URL if available
  },
  {
    name: 'Meeting Intelligence',
    tagline: 'Live transcription and analysis',
    description: 'Real-time speech-to-text and post-call summarization pipeline with about 92–95% transcription accuracy. Streams audio over WebSockets to a FastAPI Whisper worker and surfaces key points as soon as the call ends.', // TODO: Replace with your real project description
    tags: ['React', 'TypeScript', 'FastAPI', 'WebSockets', 'Whisper'],
    useCase: 'Join a call, watch the transcript appear live, and get the key points the moment it ends.',
    repoUrl: '#', // TODO: Replace with real GitHub repo URL
    demoUrl: '' // TODO: Add live demo URL if available
  },
  {
    name: 'SentixAI',
    tagline: 'Sentiment and emotion you can inspect',
    description: 'An explainable NLP classifier that pairs emotion predictions with token-level attribution so reviewers can see which words pushed the model toward each emotion.', // TODO: Replace with your real project description
    tags: ['Explainable AI', 'NLP'],
    useCase: 'Paste customer feedback and see which words pushed the model toward each emotion.',
    repoUrl: '#', // TODO: Replace with real GitHub repo URL
    demoUrl: '' // TODO: Add live demo URL if available
  },
  {
    name: 'Prosthetic Arm',
    tagline: 'Muscle-signal controlled arm',
    description: 'A low-latency EMG-driven prosthetic prototype reading MyoWare muscle sensors on an ESP32 to actuate multi-servo grip patterns in real time.', // TODO: Replace with your real project description
    tags: ['ESP32', 'MyoWare', 'Servos'],
    useCase: 'Flex a muscle and the hand closes into the grip you picked.',
    repoUrl: '#', // TODO: Replace with real GitHub repo URL
    demoUrl: '' // TODO: Add live demo URL if available
  },
  {
    name: 'Spotify Display',
    tagline: 'Now playing, on e-paper',
    description: 'A minimal desk companion that polls the Spotify API, dithers album artwork, and renders the active track on a paper-like e-paper screen.', // TODO: Replace with your real project description
    tags: ['E-paper', 'Spotify API'],
    useCase: 'Your desk shows the album that is playing, on a paper-like screen.',
    repoUrl: '#', // TODO: Replace with real GitHub repo URL
    demoUrl: '' // TODO: Add live demo URL if available
  }
];
