import { FaSignOutAlt } from 'react-icons/fa';

type SignOutProps = {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
};

export default function SignOut({ isLoggedIn, setIsLoggedIn }: SignOutProps) {
  if (!isLoggedIn) return null;

  return (
    <button
      aria-label="Sign out"
      onClick={() => {
        localStorage.removeItem('email');
        localStorage.removeItem('auth');
        setIsLoggedIn(false);
        window.location.href = '/';
      }}
      className="p-2 rounded hover:bg-red-50 text-red-600 cursor-pointer"
    >
      <FaSignOutAlt size={20} />
    </button>
  );
}
