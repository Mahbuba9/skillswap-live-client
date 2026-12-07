export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="max-w-2xl mx-auto text-center mb-12">
      {eyebrow && (
        <span className="badge badge-soft badge-secondary badge-lg font-medium">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl sm:text-4xl font-bold leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg leading-relaxed opacity-75">{subtitle}</p>
      )}
    </div>
  );
}