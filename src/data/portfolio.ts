import type { Tint } from '../components/Window'

export const person = {
  name: 'kasim ghanchi',
  fullName: 'Kasim Ishaque Ghanchi',
  role: 'ai/ml engineer',
  tagline: 'an ai/ml engineer who teaches models to read satellites, skin and the sea',
  school: 'third-year computer engineering · vidyalankar institute of technology, mumbai',
  timeZone: 'Asia/Kolkata',
  city: 'mumbai',
} as const

export const contact = {
  email: 'kasimghanchi672@gmail.com',
  phone: '+91 70215 16505',
  phoneHref: 'tel:+917021516505',
  github: 'https://github.com/kasim672',
  linkedin: 'https://www.linkedin.com/in/kasimghanchi/',
} as const

export const nav = [
  { id: 'research', label: 'research' },
  { id: 'shipped', label: 'shipped' },
  { id: 'about', label: 'about' },
  { id: 'contact', label: 'contact' },
] as const

export const about = {
  intro: [
    "i'm kasim, a third-year computer engineering student at vidyalankar institute of technology in mumbai, and an undergraduate researcher in machine learning there since june 2025.",
    'i like problems where labels are scarce and the world is messy: satellite images, medical scans, fish on a market tray.',
  ],
  craft: {
    lead: 'most of my time goes into the parts that decide whether a result is real: splits i check for leakage, baselines that are fair, and ',
    highlight: 'numbers i can trace back to a file.',
  },
  closing: "right now i'm looking for a research internship with people who do this better than i do.",
} as const

export type LabStudy = {
  name: string
  question: string
  hypotheses: readonly string[]
  built: string
}

export const lab: readonly LabStudy[] = [
  {
    name: 'medical imaging foundation models',
    question: 'With 1 to 10% of the labels, do RETFound, BiomedCLIP and DINOv2 beat ImageNet transfer on retinal grading and skin lesions? (RETFound weights not obtained yet.)',
    hypotheses: [
      'A linear probe on DINOv2 ViT-S/14 beats a size-matched ImageNet ViT-S/16 at 1, 5 and 10% labels.',
      'At 10% labels, label-fair synthetic images raise macro-F1 over a class-balanced-sampling control by at least 0.02 on at least one dataset.',
      'Saliency maps are tested for faithfulness with deletion and insertion curves, not for clinical meaning.',
    ],
    built: 'six encoders, linear probe and fine-tuning loops, a 19.4M-parameter DDPM, Grad-CAM and attention rollout',
  },
  {
    name: 'reef fish biomass upscaling',
    question: 'Which habitat, ocean and human-pressure covariates predict reef fish biomass, and do the predictions transfer to unsurveyed Red Sea reefs?',
    hypotheses: [
      'Spatial cross-validation error exceeds random cross-validation error for every model.',
      'Tree models beat the linear baseline by at least 0.05 ln-units.',
      'Block-calibrated conformal intervals cover within 5 points of nominal, and part of the Red Sea grid falls outside the area of applicability.',
    ],
    built: 'Reef Life Survey pipeline, five models, block bootstrap and split-conformal intervals, a Faster R-CNN detector baseline (code only), 121 tests on synthetic data',
  },
  {
    name: 'fish catch species and length',
    question: 'How much do lighting, viewpoint, occlusion and blur break species identification on catch photos, and length estimation on synthetic renders?',
    hypotheses: [
      'At 1 and 5 images per species, BioCLIP features beat DINOv2 ViT-S/14.',
      'The BioCLIP advantage shrinks as the number of images per species grows to 25.',
      'With a scale reference, length error falls, and the scale step alone stays under 5% MAPE on synthetic renders.',
    ],
    built: 'four frozen backbones, few-shot classifiers, MobileSAM and ArUco length measurement, 8 perturbation families at 5 severities',
  },
]

export type ShippedProject = {
  name: string
  file: string
  blurb: string
  stack: readonly string[]
  tint: Tint
  repo?: string
  live?: string
}

export const shipped: readonly ShippedProject[] = [
  {
    name: 'MedReach',
    file: 'medreach',
    blurb: 'A Mumbai emergency portal: find hospitals, blood banks and ambulance listings and send requests. Listed information, not live bed availability.',
    stack: ['javascript', 'web'],
    tint: 'coral',
    repo: 'https://github.com/kasim672/medreach',
    live: 'https://medreachforyou.com',
  },
  {
    name: 'MCP server for MS Teams',
    file: 'mcp-server-msteams',
    blurb: 'Connects AI assistants to Microsoft Teams over the Model Context Protocol, using standard user sign-in flows.',
    stack: ['typescript', 'mcp'],
    tint: 'lilac',
    repo: 'https://github.com/kasim672/mcp-server-msteams',
  },
  {
    name: 'LanFlux',
    file: 'lanflux',
    blurb: 'Browser-to-browser file sharing over WebRTC with SHA-256 verification and experimental IsolationForest anomaly monitoring.',
    stack: ['webrtc', 'fastapi', 'scikit-learn'],
    tint: 'reef',
    repo: 'https://github.com/kasim672/LanFlux',
  },
  {
    name: 'Skin disease detection',
    file: 'skin-23-classes',
    blurb: 'A 23-class dermatology image classifier with augmentation, confusion-matrix evaluation and a web inference page. My research work at VIT.',
    stack: ['pytorch', 'tensorflow', 'cnn'],
    tint: 'rose',
  },
  {
    name: 'PashuNet-AI',
    file: 'pashunet-ai',
    blurb: 'Buffalo breed recognition (17 breeds) with a cattle-or-buffalo first stage, multi-image input and confidence checks.',
    stack: ['python', 'deep learning'],
    tint: 'ndvi',
    repo: 'https://github.com/kasim672/PashuNet-AI',
  },
  {
    name: 'PromisePulse',
    file: 'promise-pulse',
    blurb: 'A dashboard over the historical Olist e-commerce data (2016 to 2018): warehouse, analytics and an offline late-delivery model with modest held-out skill (ROC AUC about 0.70).',
    stack: ['javascript', 'analytics'],
    tint: 'sand',
    repo: 'https://github.com/kasim672/PromisePulse',
    live: 'https://promise-pulse-rose.vercel.app/',
  },
  {
    name: 'Spanish EIT scorer',
    file: 'spanish-eit-scorer',
    blurb: "Automatic scoring for Spanish elicited imitation tests: alignment-based scoring, error analysis and Cohen's kappa reliability checks.",
    stack: ['python', 'nlp'],
    tint: 'sky',
    repo: 'https://github.com/kasim672/spanish-eit-scorer',
  },
  {
    name: 'OpenFOAM GUI for Blender',
    file: 'fossee-openfoam-gui',
    blurb: 'A FOSSEE screening project: a Blender add-on that builds and edits 3D meshes from YAML, on top of a hand-written binary tree.',
    stack: ['python', 'blender api', 'yaml'],
    tint: 'mint',
  },
]

export const system = {
  rows: [
    { key: 'school', value: 'Vidyalankar Institute of Technology, Mumbai' },
    { key: 'degree', value: 'B.Tech Computer Engineering, 2024 to 2028' },
    { key: 'role', value: 'Undergraduate Researcher, ML and deep learning, June 2025 to now' },
    { key: 'certs', value: 'Machine Learning Specialization (Andrew Ng) · Deep Learning Specialization, in progress' },
    { key: 'earlier', value: 'HSC 75%, Pace Science Junior College · SSC 85%, Mount Mary High School' },
  ],
} as const

export const requirements = [
  { group: 'models', items: ['torch', 'torchgeo', 'timm', 'tensorflow', 'keras', 'scikit-learn', 'xgboost'] },
  { group: 'vision and data', items: ['opencv-python', 'numpy', 'pandas', 'scipy', 'matplotlib', 'seaborn', 'plotly', 'mlflow'] },
  { group: 'agents and serving', items: ['ollama', 'pydantic', 'fastapi', 'flask', 'django'] },
  { group: 'collection', items: ['requests', 'beautifulsoup4', 'selenium'] },
  { group: 'everything else', items: ['jupyter', 'git', 'react', 'typescript', 'c', 'java', 'sql'] },
] as const
