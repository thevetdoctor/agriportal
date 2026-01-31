import { FiSkipBack } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export default function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      aria-label="Go back"
      onClick={() => navigate('/dashboard')}
      className="p-2 rounded hover:bg-blue-50 text-blue-600 cursor-pointer"
    >
      <FiSkipBack size={20} />
    </button>
  );
}
