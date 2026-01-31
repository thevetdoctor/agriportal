import { Link, Navigate } from 'react-router-dom';
import ActionCard from '../cards/ActionCard';
import QuestionCard from '../cards/QuestionCard';
import { useEffect, useState } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import type { AxiosResponse } from 'axios';
import { formatDistanceToNow } from 'date-fns';
import Loading from '../shared/Loading';
import PageHeader from '../shared/PageHeader';

const RequestStatus = {
  PENDING: 'pending',
  ANSWERED: 'answered',
} as const;

type RequestStatus = (typeof RequestStatus)[keyof typeof RequestStatus];

interface Question {
  id: string;
  question: string;
  status: RequestStatus;
  createdAt: string;
}

export default function Dashboard({
  isLoggedIn,
  setIsLoggedIn,
}: {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
}) {
  const [recentQuestions, setRecentQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [requestsLoading, setRequestsLoading] = useState<boolean>(false);
  const farmer =
    localStorage.getItem('auth') !== 'undefined'
      ? JSON.parse(localStorage.getItem('auth') ?? '{}').user?.firstName
      : 'Farmer';
  // console.log(farmer)
  const fetchQuestions = async () => {
    setRequestsLoading(true);
    const limit = 3;
    try {
      const res: AxiosResponse<any> = await axiosInstance.get(
        `/requests?limit=${limit}&${new URLSearchParams({
          userId: localStorage.getItem('email') || '',
        }).toString()}`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
      const requestsResult = res?.data?.data?.requests;
      setRecentQuestions(requestsResult);
      setRequestsLoading(false);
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
      setRequestsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
    return () => {};
  }, []);

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }
  return (
    <div className="max-w-6xl mx-auto px-2 py-2 space-y-10">
      <PageHeader
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        back={false}
      />

      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="text-xl font-bold mb-6">👋 Welcome back, {farmer}</h1>
        <p className="text-gray-600">
          View your flock health questions and expert responses
        </p>
      </header>

      {/* Quick Actions */}
      <section className="grid sm:grid-cols-3 gap-4">
        <ActionCard
          title="Ask a Question"
          description="Get expert help for your flock"
          to="/ask"
        />
        <ActionCard
          title="My Questions"
          description="View previous questions & responses"
          to="/questions"
        />
        <ActionCard
          title="My Flocks"
          description="Manage and monitor your flocks"
          to="/flocks"
        />
      </section>

      {/* Recent Questions */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Recent Questions</h2>
        {error && <p className="text-md text-red-600 text-center">{error}</p>}

        <div className="space-y-3">
          {!requestsLoading &&
            recentQuestions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question.question}
                status={question.status || RequestStatus.PENDING}
                date={formatDistanceToNow(new Date(question.createdAt), {
                  addSuffix: true,
                })}
              />
            ))}
          {!requestsLoading && recentQuestions.length === 0 && (
            <p className="text-md text-gray-600 text-center">
              You have no recent questions.
            </p>
          )}
          {requestsLoading && (
            <Loading text="Looking up your recent questions..." />
          )}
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
