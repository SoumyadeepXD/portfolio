/*
 * Controls: Personal text, skills, links, and the `personality` config block.
 * Safe to edit: Everything inside window.PROFILE.
 */

window.PROFILE = {
  name: 'Soumyadeep Dolui',
  location: 'Kolkata, India',
  roleLine: '3rd-year B.Tech CSE (AI/ML) · AI systems and Java/Python backends',
  intro: '3rd-year B.Tech CSE (AI/ML) at IEM Kolkata. I build AI systems and the backends that carry them.',
  about: 'I like problems where a model has to work inside a real system: a live transcript, an exam hall with no internet, a muscle signal driving a motor. I train and fine-tune models in PyTorch, then build the Java and Python services that make them usable.',
  facts: [
    { key: 'Studying', value: 'B.Tech CSE (AI/ML), IEM Kolkata' },
    { key: 'Graduating', value: 'June 2028' },
    { key: 'Looking for', value: 'SDE and AI/ML engineer roles' }
  ],
  email: 'soumyadeep.dolui2312@gmail.com',
  resumeUrl: 'assets/resume.pdf',
  links: {
    github: 'https://github.com/SoumyadeepXD',
    linkedin: 'https://www.linkedin.com/in/soumyadeepxd',
    leetcode: 'https://leetcode.com/u/SoumyadeepXD',
    huggingface: 'https://huggingface.co/SoumyadeepXD'
  },
  roles: [
    'SDE',
    'AI/ML engineer',
    'Java and Python backends'
  ],
  skills: [
    'PyTorch',
    'HuggingFace',
    'LoRA',
    'LangGraph',
    'RAG',
    'Java',
    'Spring Boot',
    'FastAPI',
    'React',
    'TypeScript',
    'WebSockets',
    'ESP32'
  ],
  secondaryMarquee: [
    'AI systems',
    'Java & Python backends',
    'Fine-tuned models',
    'Real-time pipelines',
    'Embedded ML'
  ],
  personality: {
    // TODO(me): Rewrite this 3–4 line "About me" block in your own words
    aboutMe: [
      'I build things that have to work outside a notebook — real-time pipelines, services, and tools people actually run.',
      'Away from the IDE, I tinker with hardware: ESP32 sensor rigs and an e-paper vinyl now-playing display on my desk.',
      'Based in Kolkata, studying CSE (AI/ML) at IEM and obsessing over systems that stay calm under load.'
    ],
    greetings: {
      morning: 'good morning,',
      afternoon: 'good afternoon,',
      evening: 'good evening,',
      lateNight: 'still up? me too.'
    },
    footerClock: {
      city: 'Kolkata',
      suffix: 'Made with chai.'
    },
    photo: {
      src: 'assets/photo.jpg',
      alt: 'Soumyadeep Dolui'
    },
    tabHiddenTitle: 'come back, still building…'
  }
};
