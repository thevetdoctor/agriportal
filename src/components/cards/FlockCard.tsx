export default function FlockCard({
  flockName,
  flockType,
  type,
  ageInDays,
  breed,
  quantity,
  healthStatus,
  createdAt,
}: any) {
  return (
    <div className="border rounded-lg p-4 flex justify-between items-start cursor-pointer hover:bg-gray-50 transition mb-4">
      {/* Left content */}
      <div className="text-start mr-4 space-y-1">
        <p className="font-medium text-base">{flockName}</p>

        <p className="text-sm text-gray-600">
          {flockType} • {breed} • {type}
        </p>

        <p className="text-sm text-gray-600">Age: {ageInDays}</p>

        <p className="text-sm text-gray-600">Quantity: {quantity}</p>

        {createdAt && <p className="text-xs text-gray-400">{createdAt}</p>}
      </div>

      {/* Status badge */}
      <span
        className={`text-sm px-3 py-1 rounded h-max capitalize ${
          healthStatus === 'healthy'
            ? 'bg-green-100 text-green-700'
            : healthStatus === 'attention'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-red-100 text-red-700'
        }`}
      >
        {healthStatus}
      </span>
    </div>
  );
}
