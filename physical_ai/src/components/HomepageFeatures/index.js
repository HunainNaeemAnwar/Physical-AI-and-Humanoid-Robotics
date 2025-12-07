import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Clear & Concise Explanations',
    description: (
      <>
        Grasp complex concepts of Physical AI and Humanoid Robotics with simple language and minimal jargon, designed for beginners to intermediate learners.
      </>
    ),
  },
  {
    title: 'Visualizing Workflows & Architectures',
    description: (
      <>
        Understand intricate robot systems and AI integration through intuitive, text-based diagrams (Mermaid/ASCII) that illustrate complex processes.
      </>
    ),
  },
  {
    title: 'Comprehensive Conceptual Coverage',
    description: (
      <>
        Explore core topics from AI basics to sensors, control systems, and human-robot interaction, focusing on conceptual understanding without code.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      {Svg && (
        <div className="text--center">
          <Svg className={styles.featureSvg} role="img" />
        </div>
      )}
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
