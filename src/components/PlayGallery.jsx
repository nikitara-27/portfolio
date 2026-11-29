import { useState } from 'react'
import { Link } from 'react-router-dom'
import FilterBar from './FilterBar'
import styles from './PlayGallery.module.css'

const ALL = 'All'

// Unique categories, in the order they first appear in the list.
function categoriesOf(projects) {
  return [...new Set(projects.map((p) => p.category).filter(Boolean))]
}

function TileLink({ link, className, children }) {
  if (!link) return <div className={className}>{children}</div>
  if (/^https?:\/\//.test(link)) {
    return (
      <a href={link} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link to={link} className={className}>
      {children}
    </Link>
  )
}

// Figma "Play tile": image/GIF at its own proportions with the category pill
// top-left (and "Open →" bottom-left on hover when it links somewhere), then
// the title and one line of description.
function PlayTile({ title, description, category, image, imageAlt = '', link }) {
  return (
    <li className={styles.tile}>
      <TileLink link={link} className={styles.tileLink}>
        <div className={styles.media}>
          {image ? (
            <img src={image} alt={imageAlt} className={styles.image} loading="lazy" />
          ) : (
            <div className={`${styles.placeholder} t-body-sm`}>Image / GIF</div>
          )}
          {category && <span className={`${styles.category} t-tag`}>{category}</span>}
          {link && (
            <span className={`${styles.open} t-tag`} aria-hidden="true">
              Open →
            </span>
          )}
        </div>
        <div className={styles.text}>
          <h3 className={`${styles.title} t-h4`}>{title}</h3>
          {description && <p className={`${styles.description} t-body-sm`}>{description}</p>}
        </div>
      </TileLink>
    </li>
  )
}

// Figma "Gallery" (531:403): "All pieces (n)" with category filters, then a
// masonry grid — 3 columns on desktop, 2 on tablet, 1 on mobile. Renders
// nothing until there's at least one project.
function PlayGallery({ projects }) {
  const [filter, setFilter] = useState(ALL)
  if (!projects?.length) return null

  const categories = categoriesOf(projects)
  const visible = filter === ALL ? projects : projects.filter((p) => p.category === filter)

  return (
    <section className={`container ${styles.gallery}`} aria-labelledby="play-gallery-heading">
      <FilterBar
        heading="All pieces"
        headingId="play-gallery-heading"
        count={visible.length}
        filters={[ALL, ...categories]}
        selected={filter}
        onSelect={setFilter}
        label="Filter pieces"
      />
      <ul className={styles.masonry}>
        {visible.map((project) => (
          <PlayTile key={project.title} {...project} />
        ))}
      </ul>
    </section>
  )
}

export default PlayGallery
