export default function InputField({ label, type }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input type={type} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm" />
    </div>
  );
}
