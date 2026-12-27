export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://hayat-ahmedjara-portifolio.vercel.app',
  email: 'hayahmam3@gmail.com',
  phone: '+251 979 029 750',
  github: 'https://github.com/Hayat373',
  linkedin: 'https://www.linkedin.com/in/hayat-ahmedjara',
  cv: '/Hayat_Ahmedjara_CV.pdf',
};

export type Area = 'vision' | 'llm' | 'ml' | 'fullstack' | 'frontend';

export const areas: { id: Area; label: string }[] = [
  { id: 'vision', label: 'Vision & robotics' },
  { id: 'llm', label: 'LLMs' },
  { id: 'ml', label: 'Research & ML' },
  { id: 'fullstack', label: 'Full-stack' },
  { id: 'frontend', label: 'Frontend' },
];

export interface Project {
  id: string;
  title: string;
  area: Area;
  line: string;
  detail: string;
  stack: string[];
  code: string;
  live?: string;
  liveLabel?: string;
  status?: string;
}

const gh = (p: string) => `https://github.com/Hayat373/${p}`;
const cv = (p: string) => gh(`cv-portfolio/tree/main/${p}`);
const llm = (p: string) => gh(`llm-portfolio/tree/main/projects/${p}`);

export const projects: Project[] = [
  {
    id: 'swarmcda', title: 'SwarmCDA', area: 'ml',
    line: 'A particle swarm that retunes an image classifier while its input keeps changing.',
    detail: 'Course research paper with four co-authors at Addis Ababa University. The swarm searches the weights of the adaptation loss online, without labels. Across 30 runs per benchmark and six baselines, it had the lowest online error on CIFAR-100-C under a matched compute budget (32.77% against 33.40% for CoTTA) and came second on CIFAR-10-C.',
    stack: ['Python', 'PyTorch', 'Particle swarm optimization', 'Statistical testing'],
    code: gh('ST-AI-2026-A2-Group5-SwarmCDA'), live: 'https://doi.org/10.5281/zenodo.25462014', liveLabel: 'Paper & DOI',
  },
  {
    id: 'rescue-drone', title: 'Autonomous AI Rescue Drone', area: 'vision',
    line: 'A simulated drone that finds a person, flies to them and comes home.',
    detail: 'YOLO11 finds the person, a depth camera estimates the distance, and PX4 Offboard control flies the approach, the simulated delivery, the return and the landing. A second version follows a moving person using ByteTrack IDs and short-horizon motion prediction. Everything runs in Gazebo.',
    stack: ['ROS 2', 'PX4', 'Gazebo', 'YOLO11', 'ByteTrack', 'OpenCV', 'Python'],
    code: gh('autonomous-ai-rescue-drone'),
  },
  {
    id: 'smart-traffic', title: 'Smart Traffic AI', area: 'vision',
    line: 'Detects, tracks and counts vehicles in road footage.',
    detail: 'Upload a traffic video and get it back with tracked vehicles and a count for each type. Hosted on Hugging Face Spaces.',
    stack: ['YOLO11', 'ByteTrack', 'OpenCV', 'Gradio'],
    code: gh('cv-portfolio'), live: 'https://huggingface.co/spaces/Hayat373/smart-traffic-ai', liveLabel: 'Try it',
  },
  {
    id: 'multi-camera', title: 'Multi-Camera Tracking', area: 'vision',
    line: 'Follows people and objects across camera views with persistent IDs.',
    detail: 'Each camera view is tracked with ByteTrack, and every object is drawn with its ID, camera and trajectory history.',
    stack: ['YOLO11', 'ByteTrack', 'OpenCV', 'Gradio'], code: cv('multi-camera-tracking'),
  },
  {
    id: 'depth-aware', title: 'Depth-Aware Safety System', area: 'vision',
    line: 'Measures how far away detected people are and warns when they are too close.',
    detail: 'Combines YOLO11 detections with metric depth estimates from Depth-Anything V2 to report distances in metres and raise social-distancing alerts.',
    stack: ['YOLO11', 'Depth-Anything V2', 'PyTorch', 'OpenCV', 'Gradio'], code: cv('depth-aware-system'),
  },
  {
    id: 'pose', title: '3D Pose & Action Recognition', area: 'vision',
    line: 'Reads body pose and names the action: walking, sitting, running, falling.',
    detail: 'YOLO11 Pose extracts the skeleton, which is lifted to 3D for display and used to classify the action with a confidence score.',
    stack: ['YOLO11', 'Pose estimation', 'OpenCV', 'Gradio'], code: cv('3d-pose-action-recognition'),
  },
  {
    id: 'fall-detection', title: 'Fall Detection', area: 'vision',
    line: 'Raises an alert when a person falls, for elderly care and home safety.',
    detail: 'Uses pose estimation and motion analysis on images or a webcam feed.',
    stack: ['YOLO11', 'Pose estimation', 'Gradio'], code: cv('Fall-detection-system'),
  },
  {
    id: 'thermal', title: 'Thermal Night Vision', area: 'vision',
    line: 'Finds people and objects in low light and thermal-style imagery.',
    detail: 'Runs detection on the original frame and shows it beside a thermal visualization of the same scene.',
    stack: ['YOLO11', 'OpenCV', 'Gradio'], code: cv('thermal-night-vision'),
  },
  {
    id: 'retail', title: 'Smart Retail Analytics', area: 'vision',
    line: 'Shows where shoppers go and how long they stay.',
    detail: 'Tracks customers through zones such as the entrance, main shelf and checkout, then reports counts, a density chart and dwell time.',
    stack: ['YOLO11', 'OpenCV', 'Gradio'], code: cv('smart-retail-analytics'),
  },
  {
    id: 'holoinspect', title: 'HoloInspect3D', area: 'vision', status: 'In development',
    line: 'Inspect 3D models in the browser with hand gestures.',
    detail: 'A webcam tracks hand landmarks with MediaPipe and turns gestures into controls for the 3D scene, including an exploded view.',
    stack: ['MediaPipe', 'React', 'TypeScript', 'Three.js'], code: gh('holinspect3d'),
  },
  {
    id: 'ethiopian-assistant', title: 'Ethiopian AI Assistant', area: 'llm',
    line: 'A chat assistant that looks up Ethiopian history and culture before it answers.',
    detail: 'Retrieval-augmented generation over a curated knowledge base, with conversation memory and a 4-bit TinyLlama model.',
    stack: ['RAG', 'FAISS', 'Hugging Face', 'Python'], code: llm('01-ethiopian-ai-assistant'),
  },
  {
    id: 'fine-tuned', title: 'Ethiopian Domain Model', area: 'llm',
    line: 'TinyLlama fine-tuned on Ethiopian culture, history and local knowledge.',
    detail: 'Uses LoRA and 4-bit quantization, so training fits on modest hardware.',
    stack: ['LoRA', 'Hugging Face', 'PyTorch'], code: llm('02-fine-tuned-domain-model'),
  },
  {
    id: 'multi-agent', title: 'Multi-Agent Research Assistant', area: 'llm',
    line: 'Researcher and writer agents that answer together, run by a coordinator.',
    detail: 'The researcher gathers information, the writer turns it into a structured answer, and the coordinator manages the hand-off and memory.',
    stack: ['Multi-agent', 'RAG', 'Hugging Face', 'Gradio'], code: llm('03-multi-agent-researcher'),
  },
  {
    id: 'job-helper', title: 'AI Job Application Helper', area: 'llm',
    line: 'Compares a resume with a job post and drafts a cover letter.',
    detail: 'A resume analyzer and cover letter generator built with prompt engineering and retrieval.',
    stack: ['RAG', 'Prompt engineering', 'Gradio'], code: llm('04-ai-job-helper'),
  },
  {
    id: 'dst', title: 'Dst Index Forecasting', area: 'ml',
    line: 'Forecasts geomagnetic storms from solar-wind data, up to 12 hours ahead.',
    detail: 'My internship work at the Space Science and Geospatial Institute. One-dimensional CNNs trained on NASA OMNI data from 2000 to 2024 predict the Dst index 1, 2, 6 and 12 hours ahead.',
    stack: ['Python', 'CNN', 'Time series'], code: gh('DstNet-CNN'),
  },
  {
    id: 'stocks', title: 'Stock Price Prediction', area: 'ml',
    line: 'Enter a ticker and get an LSTM forecast for the next five days.',
    detail: 'A web app that trains on historical prices and plots the predicted closing prices.',
    stack: ['LSTM', 'TensorFlow', 'Flask', 'Python'], code: gh('StockPricePrediction'),
  },
  {
    id: 'nuliang', title: 'NÜLIANG', area: 'fullstack', status: 'Hackathon prototype',
    line: 'An Amharic-first support platform for survivors of gender-based violence.',
    detail: 'Built for the Biruh-Enat Women’s Tech Innovation Hackathon 2026. It combines voice and text chat, an encrypted evidence vault, report drafting with consent checks, and matching to support services.',
    stack: ['FastAPI', 'Next.js', 'TypeScript', 'RAG'], code: gh('N-LIANG-'), live: 'https://n-liang.vercel.app',
  },
  {
    id: 'futurenest', title: 'Future Nest', area: 'fullstack',
    line: 'Digital time capsules: write now, open later.',
    detail: 'People sign up, store messages, images and files, choose an opening date and share capsules with others.',
    stack: ['NestJS', 'React', 'PostgreSQL', 'Docker'], code: gh('futureNest'),
  },
  {
    id: 'studybuddy', title: 'Study Buddy', area: 'fullstack',
    line: 'Flashcards, quizzes, study groups and chat in one place.',
    detail: 'A learning platform with accounts, group invitations, shared resources and study scheduling.',
    stack: ['Laravel', 'MySQL', 'Tailwind CSS'], code: gh('Study_Buddy'),
  },
  {
    id: 'forma3d', title: 'Forma3D', area: 'frontend',
    line: 'A browser studio for viewing and restyling 3D products.',
    detail: 'Import a GLB or GLTF model, change its colour, roughness and metalness, and read its dimensions.',
    stack: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS'], code: gh('forma3d'), live: 'https://forma3d-three.vercel.app',
  },
  {
    id: 'marketmuse', title: 'MarketMuse', area: 'frontend',
    line: 'A fashion storefront concept built around moving 3D forms.',
    detail: 'Interactive 3D product views, a shopping bag and wishlist, and sound generated in the browser.',
    stack: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS'], code: gh('marketmuse'), live: 'https://marketmuse-topaz.vercel.app',
  },
  {
    id: 'pulseboard', title: 'Pulseboard', area: 'frontend',
    line: 'A logistics dashboard for shipments, revenue and delivery performance.',
    detail: 'Interactive charts, a searchable shipment table and CSV export, running on sample data.',
    stack: ['React', 'TypeScript', 'Recharts'], code: gh('pulseboard'), live: 'https://pulseboard-alpha-gray.vercel.app',
  },
];

export const project = (id: string) => projects.find((p) => p.id === id)!;

export const skillTrails: { name: string; skills: string[] }[] = [
  { name: 'See', skills: ['YOLO11', 'OpenCV', 'ByteTrack', 'Pose estimation', 'Depth-Anything V2', 'MediaPipe'] },
  { name: 'Learn', skills: ['Python', 'PyTorch', 'TensorFlow', 'CNN', 'LSTM', 'Time series', 'Statistical testing', 'Particle swarm optimization'] },
  { name: 'Reason', skills: ['RAG', 'LoRA', 'Multi-agent', 'Prompt engineering', 'Hugging Face', 'FAISS', 'Gradio'] },
  { name: 'Fly', skills: ['ROS 2', 'PX4', 'Gazebo'] },
  { name: 'Ship', skills: ['React', 'TypeScript', 'Next.js', 'Three.js', 'Tailwind CSS', 'Recharts', 'FastAPI', 'NestJS', 'Laravel', 'Flask', 'PostgreSQL', 'MySQL', 'Docker'] },
];

export const timeline = [
  {
    when: 'March – June 2026', title: 'AI Engineer Intern, Space Weather', org: 'Space Science and Geospatial Institute (SSGI)',
    points: [
      'Developed CNN models that forecast the Dst geomagnetic index 1, 2, 6 and 12 hours ahead.',
      'Built the preprocessing, training and evaluation pipeline on NASA OMNI solar-wind data.',
      'Compared results with other teams’ models and delivered the final report and presentation.',
    ],
  },
  {
    when: '2024', title: 'AI Research Intern', org: 'iCog Labs, Addis Ababa',
    points: [
      'Contributed to an AI assistant for biological network motif analysis, integrating the SPMiner neural subgraph-matching decoder.',
      'Ran the workflow on GitHub Actions to work around local memory limits.',
    ],
  },
  {
    when: '2023', title: 'Volunteer, Web Development Support', org: 'Tech Mentors Program',
    points: ['Helped the team with HTML, CSS and JavaScript for its front end.'],
  },
  {
    when: 'September 2022 – June 2027 (expected)', title: 'BSc in Software Engineering, AI Stream', org: 'Addis Ababa University',
    points: ['Coursework in artificial intelligence, machine learning, deep learning and computer vision.'],
  },
];

export const awards = [
  { title: '1st place, AI-Driven Cyber Solution Competition', by: 'National competition' },
  { title: 'Machine Learning Specialization (3 courses)', by: 'Coursera' },
  { title: 'Deep Learning Specialization', by: 'Coursera' },
  { title: 'AI UNIPOD Program', by: 'Certificate of completion' },
  { title: '50 Days of Robotics', by: 'Robotry, September 2026' },
  { title: 'Tech Mentors Volunteer Certificate', by: 'NSDA' },
];
