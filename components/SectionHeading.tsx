interface Props {
  id: string;
  title: string;
  subtitle?: string;
}

/** Sits in the left column of a .split section. */
export default function SectionHeading({ id, title, subtitle }: Props) {
  return (
    <div className="max-w-xl">
      <h2 id={id} className="h2">{title}</h2>
      {subtitle && <p className="mt-3 text-slate">{subtitle}</p>}
    </div>
  );
}
