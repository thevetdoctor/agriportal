import { Link } from 'react-router-dom';

export default function ActionCard({
  title,
  description,
  to,
}: {
  title: string;
  description: string;
  to: string;
}) {
  return (
    <Link
      to={to}
      className="border rounded-xl p-5 hover:shadow-md transition bg-white"
    >
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-600 mt-1">{description}</p>
    </Link>
  );
}
