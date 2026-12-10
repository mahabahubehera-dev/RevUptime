import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/seo/json-ld';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, SITE_URL } from '@/lib/seo';

const articlePath = '/blog/predictive-maintenance-in-manufacturing';
const guideDescription = 'Discover how predictive maintenance in manufacturing reduces downtime, lowers costs, and extends equipment life. Learn technologies, steps, and ROI.';
const imageBase = '/images/predictive-maintenance-manufacturing';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Predictive Maintenance in Manufacturing | RevUptime',
    description: guideDescription,
    path: articlePath,
    absoluteTitle: true,
  }),
  openGraph: {
    type: 'article',
    siteName: 'RevUptime',
    title: 'Predictive Maintenance in Manufacturing | RevUptime',
    description: guideDescription,
    url: articlePath,
    images: [{ url: `${imageBase}/pdm-mfg-cover.png`, width: 1672, height: 941, alt: 'Predictive maintenance in manufacturing: reduce downtime and improve performance' }],
  },
};

const contents = [
  ['what-is-pdm', 'What is predictive maintenance?'],
  ['comparison', 'Predictive vs. preventive vs. reactive'],
  ['how-it-works', 'How predictive maintenance works'],
  ['technologies', 'Key technologies'],
  ['benefits', 'Top benefits in manufacturing'],
  ['use-cases', 'Real-world use cases'],
  ['challenges', 'Challenges to expect'],
  ['roadmap', 'Practical implementation roadmap'],
  ['future', 'The future of predictive maintenance'],
  ['faqs', 'Frequently asked questions'],
  ['conclusion', 'Conclusion'],
] as const;

const maintenanceComparison = [
  ['Reactive maintenance', 'Fix it after it breaks. Cheap upfront, but it causes costly emergency repairs, safety risks, and lost production.'],
  ['Preventive maintenance', 'Service machines on a fixed schedule (every 500 hours, for example). Better than reactive, but it often replaces healthy parts and still misses unexpected failures.'],
  ['Predictive maintenance', 'Service machines based on their actual condition. Maintenance happens only when data shows it is needed.'],
] as const;

const workflowSteps = [
  ['1. Data collection', 'IoT sensors capture vibration, temperature, pressure, acoustic emissions, oil quality, and power consumption from critical assets.'],
  ['2. Data transmission and storage', 'Data flows through edge devices or gateways to a cloud or on-premise platform, often connected to the plant’s SCADA, MES, or CMMS systems.'],
  ['3. Analysis and modeling', 'Machine learning models learn what "normal" looks like for each asset and detect anomalies that signal wear, misalignment, imbalance, or lubrication problems.'],
  ['4. Prediction', 'The system estimates the remaining useful life (RUL) of a component and the likelihood of failure within a given time window.'],
  ['5. Action', 'Alerts trigger work orders, spare parts requests, and maintenance scheduling, ideally without manual effort.'],
] as const;

const keyTechnologies = [
  ['Industrial IoT (IIoT) sensors', 'The eyes and ears of the factory floor.'],
  ['Condition monitoring techniques', 'Vibration analysis, infrared thermography, ultrasonic testing, and oil analysis.'],
  ['Machine learning and AI', 'Algorithms that spot patterns humans cannot see in large data streams.'],
  ['Edge computing', 'Processes data close to the machine for faster alerts and lower bandwidth costs.'],
  ['Digital twins', 'Virtual replicas of equipment that simulate performance and test failure scenarios.'],
  ['CMMS/EAM integration', 'Turns predictions into scheduled, trackable maintenance tasks.'],
] as const;

const benefits = [
  ['1. Reduced Unplanned Downtime', 'By catching problems early, plants can avoid sudden stoppages. Industry studies frequently report downtime reductions in the range of 30 to 50 percent when predictive programs are mature.'],
  ['2. Lower Maintenance Costs', 'You stop replacing parts that still have life left and avoid expensive emergency repairs, overtime labor, and rush shipping for spares.'],
  ['3. Longer Equipment Life', 'Fixing small issues before they escalate protects assets from secondary damage and extends their useful life.'],
  ['4. Improved Safety', 'Catastrophic failures such as overheating, pressure ruptures, or broken components can injure workers. Early detection lowers those risks.'],
  ['5. Better Product Quality', 'Degrading machines produce defects. Healthy equipment keeps tolerances tight and reduces scrap and rework.'],
  ['6. Smarter Inventory and Planning', 'Knowing what will fail, and roughly when, lets you stock the right spare parts and schedule technicians efficiently.'],
] as const;

const useCases = [
  ['Automotive', 'Monitoring robotic welders and press machines to prevent line stoppages.'],
  ['Food and beverage', 'Tracking compressors and refrigeration units to avoid spoilage and contamination.'],
  ['Steel and metals', 'Detecting bearing wear in rolling mills operating under extreme heat and load.'],
  ['Pharmaceuticals', 'Keeping critical equipment compliant and consistently operational.'],
  ['Textiles and packaging', 'Monitoring motors and conveyors for continuous, high-speed production.'],
] as const;

const challenges = [
  ['Data quality', 'Poor sensor data leads to poor predictions.'],
  ['Legacy equipment', 'Older machines may need retrofit sensors.'],
  ['Skills gap', 'Teams need both maintenance expertise and data literacy.'],
  ['Upfront investment', 'Sensors, software, and integration require a budget.'],
  ['Change management', 'Technicians must trust and act on algorithm-driven alerts.'],
] as const;

const roadmapSteps = [
  ['Identify critical assets', 'Start with machines whose failure causes the biggest production loss, safety risk, or repair cost.'],
  ['Set clear goals', 'Define targets such as reducing unplanned downtime by a set percentage or improving OEE (Overall Equipment Effectiveness).'],
  ['Run a pilot', 'Choose one line or a handful of assets. Prove value before expanding.'],
  ['Choose the right tools', 'Evaluate sensors, analytics platforms, and integration with your existing CMMS or ERP.'],
  ['Build data foundations', 'Clean, label, and centralize historical failure and maintenance data.'],
  ['Train your team', 'Combine technician experience with analytics insights.'],
  ['Measure and scale', 'Track KPIs, refine models, and roll out to more assets.'],
] as const;

const faqs = [
  ['What is predictive maintenance in manufacturing?', 'It is a condition-based strategy that uses sensor data and analytics to predict equipment failures before they happen, so maintenance can be planned at the optimal time.'],
  ['How much does predictive maintenance cost?', 'Costs vary with the number of assets, sensor types, and software. Many manufacturers begin with a small pilot on critical machines and expand once ROI is proven.'],
  ['How long does it take to see ROI?', 'Pilot projects often show measurable results within 6 to 12 months, depending on data availability and asset criticality.'],
  ['Can predictive maintenance work on old machines?', 'Yes. Retrofit sensors can be added to older equipment to capture vibration, temperature, and current data.'],
] as const;

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Predictive Maintenance in Manufacturing: Benefits, Process & ROI',
  description: guideDescription,
  image: `${SITE_URL}${imageBase}/pdm-mfg-cover.png`,
  mainEntityOfPage: `${SITE_URL}${articlePath}`,
  author: { '@type': 'Organization', name: 'RevUptime', url: SITE_URL },
  publisher: { '@type': 'Organization', name: 'RevUptime', url: SITE_URL },
};

function GuideImage({ file, alt, width = 1731, height = 909 }: { file: string; alt: string; width?: number; height?: number }) {
  return <figure className="steel-guide-figure">
    <Image src={`${imageBase}/${file}`} alt={alt} width={width} height={height} sizes="(max-width: 900px) 100vw, 680px" />
  </figure>;
}

export default function PredictiveMaintenanceManufacturingPage() {
  return <main id="main" className="steel-guide-page">
    <div className="steel-guide-shell">
      <nav className="steel-guide-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">RevUptime</Link><ChevronRight size={14}/><Link href="/resources">Resources</Link><ChevronRight size={14}/><span>Field guide</span>
      </nav>

      <header className="steel-guide-header">
        <span className="section-eyebrow">MANUFACTURING GUIDE</span>
        <h1>Predictive Maintenance in Manufacturing</h1>
        <p>Discover how predictive maintenance in manufacturing reduces downtime, lowers costs, and extends equipment life. Learn the technologies, steps, and ROI.</p>
        <Image className="steel-guide-cover" src={`${imageBase}/pdm-mfg-cover.png`} alt="Predictive maintenance in manufacturing: reduce downtime and improve performance" width={1672} height={941} priority sizes="(max-width: 1080px) 100vw, 1050px"/>
      </header>

      <div className="steel-guide-layout">
        <article className="steel-guide-content">
          <div className="steel-guide-intro">
            <p>Every minute a production line stops, money is lost. Industry estimates suggest unplanned downtime costs industrial manufacturers tens of billions of dollars every year, and a single failed bearing or motor can halt an entire plant. This is why <Link href="/">predictive maintenance in manufacturing</Link> has moved from a nice-to-have to a core competitive strategy.</p>
            <p>In this guide, you will learn what predictive maintenance is, how it works, which technologies power it, the real benefits, and a practical roadmap to get started.</p>
          </div>

          <section id="what-is-pdm">
            <h2>What Is Predictive Maintenance in Manufacturing?</h2>
            <p>Predictive maintenance (PdM) is a data-driven approach that uses sensors, analytics, and machine learning to forecast when equipment is likely to fail, so repairs can be done just in time, neither too early nor too late.</p>
            <p>Instead of following a fixed calendar or waiting for a breakdown, manufacturers monitor the real-time condition of machines such as CNC tools, compressors, pumps, conveyors, and motors. When the data shows early warning signs, the maintenance team is alerted and can plan the fix during scheduled downtime.</p>
          </section>

          <section id="comparison">
            <h2>Predictive vs. Preventive vs. Reactive Maintenance</h2>
            <GuideImage file="pdm-mfg-comparison.png" alt="Comparison of reactive, preventive, and predictive maintenance strategies"/>
            <p>To understand the value of predictive maintenance, compare it with the two traditional approaches:</p>
            <div className="steel-guide-cards">{maintenanceComparison.map(([title, text])=><div className="steel-guide-card" key={title}><strong>{title}</strong><p>{text}</p></div>)}</div>
            <p>Many plants use a mix of all three, but the share of predictive maintenance keeps growing because it targets the failures that matter most.</p>
          </section>

          <section id="how-it-works">
            <h2>How Predictive Maintenance Works: A Step-by-Step View</h2>
            <GuideImage file="pdm-mfg-data-collection.png" alt="Industrial IoT sensors collecting vibration, temperature, pressure, and power data"/>
            <GuideImage file="pdm-mfg-transmission.png" alt="Data transmission from edge gateways to analytics, SCADA, MES, and CMMS"/>
            <ol className="steel-guide-list steel-guide-numbered">{workflowSteps.map(([title, text])=><li key={title}><strong>{title}.</strong> {text}</li>)}</ol>
          </section>

          <section id="technologies">
            <h2>Key Technologies Behind Predictive Maintenance</h2>
            <ul className="steel-guide-list">{keyTechnologies.map(([title, text])=><li key={title}><strong>{title}:</strong> {text}</li>)}</ul>
          </section>

          <section id="benefits">
            <h2>Top Benefits of Predictive Maintenance in Manufacturing</h2>
            <GuideImage file="pdm-mfg-benefits.png" alt="Top benefits of predictive maintenance: reduced downtime, lower maintenance costs, longer equipment life, and improved safety"/>
            <div className="steel-guide-cards">{benefits.map(([title, text])=><div className="steel-guide-card" key={title}><strong>{title}</strong><p>{text}</p></div>)}</div>
          </section>

          <section id="use-cases">
            <h2>Real-World Use Cases</h2>
            <ul className="steel-guide-list">{useCases.map(([title, text])=><li key={title}><strong>{title}:</strong> {text}</li>)}</ul>
          </section>

          <section id="challenges">
            <h2>Challenges to Expect</h2>
            <p>Predictive maintenance delivers strong returns, but it is not plug-and-play. Common hurdles include:</p>
            <ul className="steel-guide-list">{challenges.map(([title, text])=><li key={title}><strong>{title}:</strong> {text}</li>)}</ul>
            <p>The good news is that you can start small and scale as results come in.</p>
          </section>

          <section id="roadmap">
            <h2>How to Implement Predictive Maintenance: A Practical Roadmap</h2>
            <ol className="steel-guide-timeline">{roadmapSteps.map(([title, text])=><li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ol>
          </section>

          <section id="future">
            <h2>The Future of Predictive Maintenance</h2>
            <p>The next wave is prescriptive maintenance, where AI does not just predict a failure but recommends the best action, timing, and parts. Generative AI assistants are also helping technicians query machine histories in plain language, while agentic AI systems can automatically raise work orders and coordinate schedules. As sensors get cheaper and models get smarter, predictive maintenance will become standard even for small and mid-sized manufacturers.</p>
          </section>

          <section id="faqs" className="steel-guide-faqs">
            <h2>Frequently Asked Questions</h2>
            {faqs.map(([question, answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </section>

          <section id="conclusion">
            <h2>Conclusion</h2>
            <p>Predictive maintenance in manufacturing helps plants shift from firefighting to forecasting. By combining IIoT sensors, analytics, and a clear implementation plan, manufacturers can reduce downtime, cut costs, extend asset life, and improve safety and quality.</p>
            <p>Start with your most critical machines, prove the value with a focused pilot, and scale from there. The sooner you begin collecting and learning from your equipment data, the greater your competitive advantage.</p>
            <p>Ready to bring AI-driven maintenance and smarter operations to your business? Get in touch with <Link href="/contact">RevUptime</Link> to discuss how predictive maintenance can fit your plant.</p>
            <Link className="button steel-guide-cta" href="/pilot">Explore a 90-day pilot <ArrowRight size={16}/></Link>
          </section>

          <Link className="steel-guide-back" href="/resources">Back to all resources</Link>
        </article>

        <aside className="steel-guide-toc">
          <span>IN THIS GUIDE</span>
          <nav aria-label="In this guide">{contents.map(([id, title])=><a href={`#${id}`} key={id}>{title}</a>)}</nav>
        </aside>
      </div>
    </div>
    <JsonLd data={[
      articleJsonLd,
      breadcrumbJsonLd([{ name: 'Resources', path: '/resources' }, { name: 'Predictive maintenance in manufacturing', path: articlePath }]),
      faqJsonLd(faqs),
    ]}/>
  </main>;
}
