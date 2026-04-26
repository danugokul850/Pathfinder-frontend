import React, { useState } from 'react';
import SkillPath from '../../components/skills/SkillPath';

const initialSkills = [
  {
    id: 1,
    name: 'Excel & Spreadsheet Mastery',
    description: 'Advanced Excel — VLOOKUP, Pivot Tables, Power Query, conditional formatting. The most used tool in analytics. Master it first.',
    status: 'completed',
    progressPercentage: 100,
    difficulty: 'Beginner',
    estimatedTime: '2-3 weeks',
    modules: 4,
    resources: [
      { title: 'Excel Skills for Business - Coursera', type: 'article', url: 'https://www.coursera.org/specializations/excel' },
      { title: 'ExcelJet - Formulas & Functions', type: 'docs', url: 'https://exceljet.net/' },
      { title: 'Leila Gharani - Excel & Power BI', type: 'youtube', url: 'https://www.youtube.com/c/LeilaGharani' },
    ],
  },
  {
    id: 2,
    name: 'SQL for Data Analytics',
    description: 'Complex JOINs, subqueries, CTEs, window functions (RANK, LAG, LEAD), query optimization, and writing production-grade analytical queries.',
    status: 'in-progress',
    progressPercentage: 20,
    difficulty: 'Beginner',
    estimatedTime: '4-5 weeks',
    modules: 8,
    resources: [
      { title: 'Mode SQL Tutorial', type: 'article', url: 'https://mode.com/sql-tutorial/' },
      { title: 'SQLZoo - Interactive Practice', type: 'article', url: 'https://sqlzoo.net/' },
      { title: 'Alex The Analyst - SQL for Data Analysts', type: 'youtube', url: 'https://www.youtube.com/c/AlexTheAnalyst' },
      { title: 'LeetCode SQL Practice', type: 'article', url: 'https://leetcode.com/problemset/database/' },
    ],
  },
  {
    id: 3,
    name: 'Python for Data Science',
    description: 'Pandas for data wrangling, NumPy for numerical computing, data cleaning pipelines, and exploratory data analysis (EDA) workflows.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Intermediate',
    estimatedTime: '5-6 weeks',
    modules: 8,
    resources: [
      { title: 'Kaggle - Pandas Course (Free)', type: 'article', url: 'https://www.kaggle.com/learn/pandas' },
      { title: 'Pandas Official Docs', type: 'docs', url: 'https://pandas.pydata.org/docs/' },
      { title: 'Keith Galli - Pandas Tutorial', type: 'youtube', url: 'https://www.youtube.com/watch?v=vmEHCJofslg' },
    ],
  },
  {
    id: 4,
    name: 'Data Visualization',
    description: 'Matplotlib, Seaborn, Plotly for Python. Build interactive dashboards in Tableau and Power BI. Learn to tell compelling stories with data.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Intermediate',
    estimatedTime: '4-5 weeks',
    modules: 7,
    resources: [
      { title: 'Tableau Public (Free)', type: 'article', url: 'https://public.tableau.com/en-us/s/' },
      { title: 'Power BI Microsoft Learn', type: 'docs', url: 'https://learn.microsoft.com/en-us/power-bi/' },
      { title: 'Seaborn Docs + Gallery', type: 'docs', url: 'https://seaborn.pydata.org/examples/index.html' },
    ],
  },
  {
    id: 5,
    name: 'Statistics & Probability',
    description: 'Descriptive stats, hypothesis testing, A/B testing, confidence intervals, regression analysis, and statistical significance. Core of data-driven decisions.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Intermediate',
    estimatedTime: '4-6 weeks',
    modules: 8,
    resources: [
      { title: 'StatQuest - Statistics Made Easy', type: 'youtube', url: 'https://www.youtube.com/c/joshstarmer' },
      { title: 'Khan Academy - Statistics', type: 'article', url: 'https://www.khanacademy.org/math/statistics-probability' },
      { title: 'Think Stats (Free Book)', type: 'docs', url: 'https://greenteapress.com/wp/think-stats-2e/' },
    ],
  },
  {
    id: 6,
    name: 'Business Intelligence & Reporting',
    description: 'Build executive dashboards, KPI tracking systems, automated reports, and data pipelines that business stakeholders actually use and trust.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Intermediate',
    estimatedTime: '3-4 weeks',
    modules: 5,
    resources: [
      { title: 'Google Looker Studio (Free)', type: 'article', url: 'https://lookerstudio.google.com/' },
      { title: 'dbt (Data Build Tool) Docs', type: 'docs', url: 'https://docs.getdbt.com/' },
      { title: 'Data School - BI Best Practices', type: 'youtube', url: 'https://www.youtube.com/c/dataschool' },
    ],
  },
  {
    id: 7,
    name: 'Cloud Data Platforms',
    description: 'Google BigQuery, AWS Redshift, Snowflake. Run SQL at scale on terabytes of data. Understand data warehousing, ETL pipelines, and cloud storage.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Advanced',
    estimatedTime: '4-5 weeks',
    modules: 6,
    resources: [
      { title: 'BigQuery - Google Cloud Free Tier', type: 'article', url: 'https://cloud.google.com/bigquery/docs/introduction' },
      { title: 'Snowflake Quickstart', type: 'docs', url: 'https://quickstarts.snowflake.com/' },
      { title: 'Andreas Kretz - Data Engineering', type: 'youtube', url: 'https://www.youtube.com/c/andreaskayy' },
    ],
  },
  {
    id: 8,
    name: 'Analytics Interview Prep & Portfolio',
    description: 'Build a portfolio with 3 real-world analytics projects (SQL + Python + dashboard), practice case studies, and prepare for product analytics interviews.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Advanced',
    estimatedTime: '4 weeks',
    modules: 4,
    resources: [
      { title: 'Stratascratch - Data Interview Questions', type: 'article', url: 'https://www.stratascratch.com/' },
      { title: 'Maven Analytics - Portfolio Projects', type: 'article', url: 'https://mavenanalytics.io/projects' },
      { title: 'Alex The Analyst - Portfolio Guide', type: 'youtube', url: 'https://www.youtube.com/watch?v=0N9xekdKCwk' },
    ],
  },
];

const DARoadmap = () => {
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
          <div className="w-3 h-3 rounded-full bg-secondary"></div>
          <span className="text-xs font-bold uppercase tracking-widest opacity-50">Roadmap</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter text-secondary">DATA ANALYTICS</h1>
        <p className="opacity-60 font-medium mt-2 max-w-xl">
          Transform raw data into strategic business insights. Your path from Excel to cloud-scale analytics at top firms.
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="badge badge-secondary badge-outline font-bold">BI + SQL + Python</span>
          <span className="badge badge-neutral badge-outline font-bold">8 Phases</span>
          <span className="badge badge-neutral badge-outline font-bold">~30-38 weeks</span>
        </div>
      </div>

      <SkillPath skills={skills} onToggleComplete={handleToggleComplete} />
    </div>
  );
};

export default DARoadmap;