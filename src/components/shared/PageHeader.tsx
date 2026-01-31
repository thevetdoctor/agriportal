import SignOut from './SignOut';
import BackButton from './BackButton';

type PageHeaderProps = {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
  back?: boolean;
};

export default function PageHeader({
  isLoggedIn,
  setIsLoggedIn,
  back = true,
}: PageHeaderProps) {
  return (
    <div className="relative flex items-center p-2 my-6 bg-white shadow-sm">
      {/* Left */}
      <div className="flex-1 flex justify-start">{back && <BackButton />}</div>

      {/* Center */}
      <h1 className="absolute left-1/2 -translate-x-1/2 text-3xl font-bold">
        AgriPortal
      </h1>

      {/* Right */}
      <div className="flex-1 flex justify-end">
        <SignOut isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      </div>
    </div>
  );
}
