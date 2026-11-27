
import { useParams, Link } from 'react-router-dom';
import projectsData from '../../data/projectsData';
import styles from './ProjectDetails.module.css';

function ProjectDetails() {
  const { id } = useParams();

  const project = projectsData.find(
    (item) => item.id === Number(id)
  );

  if (!project) {
    return (
      <section className={styles.details}>
        <h2>Project not found</h2>
        <Link to="/projects" className={styles.backLink}>
          ← Back to Projects
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.details}>
      <Link to="/projects" className={styles.backLink}>
        ← Back to Projects
      </Link>

      <div className={styles.projectContent}>
        <p className={styles.label}>PROJECT DETAILS</p>

        <p className={styles.category}>
          {project.category}
        </p>

        <h1 className={styles.title}>
          {project.name}
        </h1>

        <p className={styles.description}>
          {project.description}
        </p>

        <div className={styles.techSection}>
          <h3 className={styles.techTitle}>
            Technologies Used
          </h3>

          <div className={styles.techList}>
            {project.tech.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectDetails;
