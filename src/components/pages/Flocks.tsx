import { Link, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import type { AxiosResponse } from 'axios';
import Loading from '../shared/Loading';
import type { FlockDetails } from '../../utils/util.type';
import FlockCard from '../cards/FlockCard';
import { ageInWeeks } from '../../utils/util.function';
import PageHeader from '../shared/PageHeader';
import { formatDistanceToNow } from 'date-fns';

export default function Flocks({
  isLoggedIn,
  setIsLoggedIn,
}: {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
}) {
  const [flocks, setFlocks] = useState<FlockDetails[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [flocksLoading, setFlocksLoading] = useState<boolean>(false);
  const [search, setSearch] = useState('');
  const filteredFlocks = flocks.filter((f) => {
    const term = search.trim().toLowerCase();
    if (!term) return true;

    return (
      f.flockName?.toLowerCase().includes(term) ||
      f.type?.toLowerCase().includes(term)
    );
  });

  const fetchFlocks = async () => {
    setFlocksLoading(true);
    // await new Promise((resolve) => setTimeout(resolve, 10000));
    try {
      const res: AxiosResponse<any> = await axiosInstance.get(
        `/flocks?${new URLSearchParams({
          userId: localStorage.getItem('email') || '',
        }).toString()}`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
      const flocksResult = res?.data?.data?.flocks;
      setFlocks(flocksResult);
      setFlocksLoading(false);
    } catch (error: any) {
      let errMsg: string = '';
      if (
        error.message.includes('ENOTFOUND') ||
        error.message.includes('conn')
      ) {
        errMsg = 'Poor network connection';
      }
      console.log('Something went wrong!', error.message);
      setError(errMsg ?? error.message);
    } finally {
      setFlocksLoading(false);
    }
  };

  useEffect(() => {
    fetchFlocks();
    return () => {};
  }, []);

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }
  return (
    <div className="max-w-6xl mx-auto px-2 py-2 space-y-10">
      <PageHeader isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <h2 className="text-xl font-bold mb-6">My Flocks</h2>
      <p>Manage and monitor your flocks</p>
      {error && <p className="text-md text-red-600 text-center">{error}</p>}
      <section>
        {flocks.length > 4 && (
          <div>
            <label className="block font-medium mb-3">Select Flock</label>

            <input
              type="text"
              placeholder="Search flocks…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full mb-4 px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        )}
        {!flocksLoading &&
          filteredFlocks.map((flock) => (
            <FlockCard
              key={flock.id}
              flockName={flock.flockName}
              flockType={flock.flockType}
              type={flock.type}
              breed={flock.breed}
              quantity={flock.quantity}
              healthStatus={flock.healthStatus}
              ageInDays={ageInWeeks(flock.ageInDays)}
              createdAt={formatDistanceToNow(new Date(flock.createdAt), {
                addSuffix: true,
              })}
            />
          ))}
        {!flocksLoading && filteredFlocks.length === 0 && (
          <p className="text-md text-gray-600 text-center">
            You don’t have any registered flocks yet.
          </p>
        )}
        <div className="space-y-3">
          {flocksLoading && <Loading text="Looking up your flocks..." />}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
        <h3 className="text-lg font-semibold">Need urgent help?</h3>
        <p className="text-gray-600 mb-4">
          Submit a new request and get fast assistance
        </p>
        <Link
          to="/ask"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Ask a Question
        </Link>
      </section>
    </div>
  );
}
