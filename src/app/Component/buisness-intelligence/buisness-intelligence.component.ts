import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-business-intelligence',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './buisness-intelligence.component.html',
  styleUrls: ['./buisness-intelligence.component.css']
})
export class BuisnessIntelligenceComponent {
  Stats = [
    { label: 'Faster insights', value: '3×' },
    { label: 'Cost reduction', value: '27%' },
    { label: 'Adoption rate', value: '92%' },
  ];

  capabilities = [
    {
      icon: '📊',
      title: 'Interactive dashboards',
      desc: 'Pixel-perfect dashboards with drill-downs, filters, and role-based access.'
    },
    {
      icon: '🔎',
      title: 'Self-serve analytics',
      desc: 'Empower teams with governed data and guided exploration.'
    },
    {
      icon: '⚙️',
      title: 'Data pipelines',
      desc: 'Reliable ETL/ELT across sources with automated quality checks.'
    },
    {
      icon: '🧠',
      title: 'Predictive models',
      desc: 'Forecast demand, churn, and revenue with interpretable ML.'
    }
  ];

  stack = [
    { name: 'Data sources', items: ['CRM', 'ERP', 'Web analytics', 'IoT'] },
    { name: 'Ingestion', items: ['Batch', 'Streaming', 'CDC'] },
    { name: 'Storage', items: ['Data lake', 'Warehouse'] },
    { name: 'Modeling', items: ['Semantic layer', 'Metrics'] },
    { name: 'Visualization', items: ['Dashboards', 'Storyboards'] },
    { name: 'Governance', items: ['Security', 'Lineage', 'Quality'] }
  ];

  outcomes = [
    { title: 'Revenue intelligence', metric: '+8.4%', detail: 'Quarterly uplift from pricing optimizations.' },
    { title: 'Operational efficiency', metric: '-21%', detail: 'Lower fulfillment costs via route optimization.' },
    { title: 'Customer retention', metric: '+12%', detail: 'Improved loyalty through churn early-warning.' },
  ];

  processSteps = [
    { step: '01', title: 'Discover', desc: 'Stakeholder interviews and KPI alignment.' },
    { step: '02', title: 'Design', desc: 'Data model, governance rules, and UX wireframes.' },
    { step: '03', title: 'Build', desc: 'Pipelines, semantics, dashboards, and QA.' },
    { step: '04', title: 'Adopt', desc: 'Enablement, rollouts, and continuous improvement.' }
  ];

  testimonials = [
    {
      name: 'Tahir Aslam, COO',
      quote: 'Tech Colleague turned our data into decisions. The dashboard load times are instant, and adoption is effortless.'
    },
    {
      name: 'Umar, Lead Game Developer',
      quote: 'We finally have a single source of truth. Forecast accuracy improved and the team trusts the numbers.'
    }
  ];

  faqs = [
    {
      q: 'How long does a BI implementation take?',
      a: 'Typical MVP in 4–6 weeks, full rollout in 8–12 depending on complexity and data source readiness.'
    },
    {
      q: 'Do you support on-prem and cloud?',
      a: 'Yes. We design hybrid architectures with secure connectivity and governance across environments.'
    },
    {
      q: 'Can non-technical users create reports?',
      a: 'Absolutely. We enable governed self-serve with curated datasets and guided templates.'
    }
  ];

  successStories = [
    {
      image: 'img/customer.png',
      title: 'Unlocking Deep Customer Insights',
      description: 'Leveraged advanced BI to analyze customer behavior, boosting retention and personalized marketing.',
    },
    {
      image: 'img/supply.png',
      title: 'Supply Chain Optimization',
      description: 'Used real-time data tracking to streamline supply chains, reducing costs and improving delivery times.',
    },
    {
      image: 'img/forcasting.png',
      title: 'Accurate Financial Forecasting',
      description: 'Implemented predictive models that improved budgeting accuracy and financial planning.',
    },
    {
      image: 'img/performance.png',
      title: 'Enhancing Employee Performance',
      description: 'Designed dashboards that track key performance metrics, driving productivity and engagement.',
    }
  ];
}