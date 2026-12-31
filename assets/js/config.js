'use strict';

/* ------------------------------------------------------------------
   EDIT THIS FILE to update links, projects and skills.
   Nothing else needs to change.

   Links: leave a value as '' until you have the real URL.
   - github: ''  shows "Repository link coming soon" (not clickable)
   - demo:   ''  hides the live demo link completely
   Only URLs starting with https:// or http:// are treated as valid.
------------------------------------------------------------------- */

window.SITE = {

  links: {
    email: 'benakabavimane@gmail.com',
    linkedin: 'https://www.linkedin.com/in/benakabm',
    github: 'https://github.com/BenakaBM',
    /* Resume: put your file in the "resume" folder. Any file name works.
       The site finds it by itself; the name below is only a backup for when it cannot look. */
    resume: 'resume/Benaka_BM_Resume.pdf',
    /* Only needed if the site is NOT on a github.io address: 'owner/repository' (must be public) */
    githubRepo: '',
    formEndpoint: 'https://formspree.io/f/xovejvgy'
  },

  /* Shown in this order, two per row.
     visual: truthlens | smartdocs | helpdesk | chatbot   (drawn in components.js) */
  projects: [
    {
      name: 'TruthLens AI Detector',
      description: 'AI-generated and manipulated media detection using deep learning and computer vision.',
      stack: ['Deep Learning', 'Computer Vision'],          // add the exact frameworks you used
      github: '',                                           // TODO: GitHub URL
      demo: '',                                             // TODO: live demo URL
      visual: 'truthlens'
    },
    {
      name: 'SmartDocs AI',
      description: 'Intelligent document processing and RAG-based question-answering system.',
      stack: ['RAG', 'Document Processing', 'Question Answering'],   // add the exact frameworks you used
      github: '',                                           // TODO: GitHub URL
      demo: '',                                             // TODO: live demo URL
      visual: 'smartdocs'
    },
    {
      name: 'Multi-Agent IT Helpdesk Automation',
      description: 'AI-powered IT helpdesk automation using multi-agent workflows and automated ticket handling.',
      stack: ['AI Agents', 'Multi-Agent Workflows'],        // add the exact frameworks you used
      github: '',                                           // TODO: GitHub URL
      demo: '',                                             // TODO: live demo URL
      visual: 'helpdesk'
    },
    {
      name: 'Data Analytics Chatbot',
      description: 'Conversational data analysis with CSV question-answering, exploratory data analysis, visualizations, and machine learning operations.',
      stack: ['Python', 'Streamlit', 'Google Gemini API', 'Pandas', 'Scikit-learn', 'Plotly'],
      github: 'https://github.com/BenakaBM/Data-analytics-chatbot',   // carried over from the previous site
      demo: '',                                             // TODO: live demo URL
      visual: 'chatbot'
    }
  ],

  /* items: every skill shown.  */
  skills: [
    { id: 'ai', title: 'Artificial Intelligence & Machine Learning',
      items: ['Machine Learning', 'Deep Learning', 'Generative AI', 'Large Language Models', 'Retrieval-Augmented Generation', 'AI Agents', 'NLP', 'Model Evaluation'] },
    { id: 'cv', title: 'Computer Vision',
      items: ['OpenCV', 'Image Processing', 'Image Classification', 'Object Detection', 'Image Segmentation', 'Feature Extraction', 'CNN', 'Vision Transformers', 'PyTorch', 'TensorFlow'] },
    { id: 'dev', title: 'Programming & Development',
      items: ['Python', 'C', 'SQL', 'JavaScript', 'FastAPI', 'Streamlit', 'REST APIs'] },
    { id: 'tools', title: 'Frameworks & Tools',
      items: ['Hugging Face', 'LangChain', 'Google Gemini API', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Plotly'] },
    { id: 'infra', title: 'Databases & Infrastructure',
      items: ['MySQL', 'SQLite', 'Qdrant', 'Git', 'GitHub', 'Docker', 'Linux', 'Cloud Deployment'] }
  ],

  research: [
    { title: 'Computer Vision', visual: 'detect', note: 'Finding what is in a scene, and where.' },
    { title: 'Image Analysis & Processing', visual: 'histogram', note: 'Reading the signal inside the pixels.' },
    { title: 'Deep Learning', visual: 'layers', note: 'Features learned layer by layer.' },
    { title: 'Generative AI', visual: 'denoise', note: 'Structure drawn out of noise.' },
    { title: 'Large Language Models', visual: 'tokens', note: 'Meaning, one token at a time.' },
    { title: 'Multimodal AI', visual: 'multimodal', note: 'Images and text in one space.' },
    { title: 'Agent Development', visual: 'agents', note: 'Models that plan, use tools and work together.' },
    { title: 'AI-powered Automation', visual: 'loop', note: 'Models that carry out the next step.' }
  ],

  exploring: ['Computer Vision', 'Vision Transformers', 'Multimodal AI', 'AI Agents', 'RAG Architectures', 'Intelligent Automation']
};
