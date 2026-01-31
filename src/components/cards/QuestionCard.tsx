export default function QuestionCard({
  question,
  status,
  date,
}: {
  question: string;
  status: 'answered' | 'pending';
  date: string;
}) {
  return (
    <div className="border rounded-lg p-4 flex justify-between cursor-pointer">
      <div className="text-start mr-4">
        <p className="font-medium">{question}</p>
        <p className="text-sm text-gray-500">{date}</p>
      </div>

      <span
        className={`text-sm px-3 py-1 rounded h-max ${
          status === 'answered'
            ? 'bg-green-100 text-green-700'
            : 'bg-yellow-100 text-yellow-700'
        }`}
      >
        {status}
      </span>
    </div>
  );
}
