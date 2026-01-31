export default function Loading({ text }: { text: string }) {
  return (
    <>
      <div className="mx-auto my-4 h-6 w-6 animate-spin rounded-full border-2 border-gray-100 border-t-blue-600">
        Z
      </div>
      <p className="text-md text-gray-600 text-center">{text}</p>
    </>
  );
}
