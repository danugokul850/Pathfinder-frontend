import React, { useState } from 'react';
import SkillPath from '../../components/skills/SkillPath';

const initialSkills = [
  {
    id: 1,
    name: 'Python for ML',
    description: 'Python syntax, NumPy, Pandas, Matplotlib. These are the daily tools of every ML engineer — master them before anything else.',
    status: 'completed',
    progressPercentage: 100,
    difficulty: 'Beginner',
    estimatedTime: '3-4 weeks',
    modules: 5,
    resources: [
      { title: 'Python for Everybody - Coursera', type: 'article', url: 'https://www.coursera.org/specializations/python' },
      { title: 'NumPy Official Docs', type: 'docs', url: 'https://numpy.org/doc/stable/' },
      { title: 'Pandas Tutorial - Corey Schafer', type: 'youtube', url: 'https://www.youtube.com/playlist?list=PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS' },
    ],
  },
  {
    id: 2,
    name: 'Mathematics for ML',
    description: 'Linear Algebra (vectors, matrices, eigenvalues), Calculus (gradients, chain rule), Probability & Statistics. The language of machine learning.',
    status: 'in-progress',
    progressPercentage: 30,
    difficulty: 'Intermediate',
    estimatedTime: '6-8 weeks',
    modules: 8,
    resources: [
      { title: 'Mathematics for ML - Coursera', type: 'article', url: 'https://www.coursera.org/specializations/mathematics-machine-learning' },
      { title: '3Blue1Brown - Linear Algebra', type: 'youtube', url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab' },
      { title: 'StatQuest - Statistics', type: 'youtube', url: 'https://www.youtube.com/c/joshstarmer' },
    ],
  },
  {
    id: 3,
    name: 'Classical Machine Learning',
    description: 'Supervised learning (Linear/Logistic Regression, SVM, Decision Trees, Random Forest), Unsupervised learning (K-Means, PCA), and model evaluation.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Intermediate',
    estimatedTime: '6-8 weeks',
    modules: 10,
    resources: [
      { title: 'ML Specialization - Andrew Ng (Coursera)', type: 'article', url: 'https://www.coursera.org/specializations/machine-learning-introduction' },
      { title: 'Scikit-learn Docs', type: 'docs', url: 'https://scikit-learn.org/stable/' },
      { title: 'Kaggle Learn - ML', type: 'article', url: 'https://www.kaggle.com/learn/intro-to-machine-learning' },
    ],
  },
  {
    id: 4,
    name: 'Deep Learning & Neural Networks',
    description: 'Feedforward networks, CNNs, RNNs, LSTMs, Transformers. Implement with PyTorch and TensorFlow. Understand backpropagation deeply.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Advanced',
    estimatedTime: '8-10 weeks',
    modules: 12,
    resources: [
      { title: 'Deep Learning Specialization - Andrew Ng', type: 'article', url: 'https://www.coursera.org/specializations/deep-learning' },
      { title: 'PyTorch Official Tutorial', type: 'docs', url: 'https://pytorch.org/tutorials/' },
      { title: 'Andrej Karpathy - Neural Nets from Scratch', type: 'youtube', url: 'https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ' },
    ],
  },
  {
    id: 5,
    name: 'Natural Language Processing',
    description: 'Text preprocessing, Word Embeddings, Attention mechanism, BERT, GPT, and building real NLP applications using HuggingFace.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Advanced',
    estimatedTime: '6-8 weeks',
    modules: 9,
    resources: [
      { title: 'HuggingFace NLP Course (Free)', type: 'docs', url: 'https://huggingface.co/learn/nlp-course/chapter1/1' },
      { title: 'Stanford CS224N - NLP with Deep Learning', type: 'youtube', url: 'https://www.youtube.com/playlist?list=PLoROMvodv4rOSH4v6133s9LFPRHjEmbmJ' },
      { title: 'Krish Naik - NLP Playlist', type: 'youtube', url: 'https://www.youtube.com/c/KrishNaik' },
    ],
  },
  {
    id: 6,
    name: 'Computer Vision',
    description: 'Image classification, Object Detection (YOLO), Image Segmentation, GANs. Build vision models with OpenCV and pretrained CNNs.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Advanced',
    estimatedTime: '5-6 weeks',
    modules: 7,
    resources: [
      { title: 'CS231n - Stanford Computer Vision', type: 'article', url: 'http://cs231n.stanford.edu/' },
      { title: 'OpenCV Python Tutorial', type: 'docs', url: 'https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html' },
      { title: 'Roboflow - Computer Vision Projects', type: 'article', url: 'https://roboflow.com/' },
    ],
  },
  {
    id: 7,
    name: 'MLOps & Model Deployment',
    description: 'Deploy ML models using FastAPI, Flask, Docker. Model monitoring, versioning with MLflow, serving with TorchServe, and CI/CD for ML.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Advanced',
    estimatedTime: '4-5 weeks',
    modules: 6,
    resources: [
      { title: 'MLflow Docs', type: 'docs', url: 'https://mlflow.org/docs/latest/index.html' },
      { title: 'FastAPI + ML Deployment - Patrick Loeber', type: 'youtube', url: 'https://www.youtube.com/c/PythonEngineer' },
      { title: 'Made With ML - MLOps Course', type: 'article', url: 'https://madewithml.com/' },
    ],
  },
  {
    id: 8,
    name: 'ML Interview Prep & Projects',
    description: 'Build 2-3 end-to-end ML projects, prepare for ML system design interviews, and practice ML coding rounds on LeetCode and Kaggle competitions.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Advanced',
    estimatedTime: '4-6 weeks',
    modules: 5,
    resources: [
      { title: 'ML System Design Interview - Educative', type: 'article', url: 'https://www.educative.io/courses/machine-learning-system-design' },
      { title: 'Kaggle Competitions', type: 'article', url: 'https://www.kaggle.com/competitions' },
      { title: 'Papers With Code - SOTA Projects', type: 'article', url: 'https://paperswithcode.com/' },
    ],
  },
];

const MLRoadmap = () => {
  const [skills, setSkills] = useState(initialSkills);

  const handleToggleComplete = (id) => {
    setSkills((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const next = s.status === 'completed' ? 'in-progress' : 'completed';
        return { ...s, status: next, progressPercentage: next === 'completed' ? 100 : 50 };
      })
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-3 h-3 rounded-full bg-accent"></div>
          <span className="text-xs font-bold uppercase tracking-widest opacity-50">Roadmap</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter text-accent">AI & MACHINE LEARNING</h1>
        <p className="opacity-60 font-medium mt-2 max-w-xl">
          The frontier of technology. Build intelligent systems that learn, reason, and create. Your path from Python to production ML.
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="badge badge-accent badge-outline font-bold">Deep Learning</span>
          <span className="badge badge-neutral badge-outline font-bold">8 Phases</span>
          <span className="badge badge-neutral badge-outline font-bold">~42-55 weeks</span>
        </div>
      </div>

      <SkillPath skills={skills} onToggleComplete={handleToggleComplete} />
    </div>
  );
};

export default MLRoadmap; 