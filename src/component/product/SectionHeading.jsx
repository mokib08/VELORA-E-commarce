export default function SectionHeading({
  eyebrow,
  title,
  description,
  link,
  linkText = 'View all',
}) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>

      {link && (
        <a className="text-link" href={link}>
          {linkText}
          <i className="ri-arrow-right-line" />
        </a>
      )}
    </div>
  );
}