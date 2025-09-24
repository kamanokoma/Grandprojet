const LocalFilterBar = () => {
  const filters = ['Tous', 'Artisans', 'Guides', 'Agriculteurs', 'Artistes'];
  const [active, setActive] = useState('Tous');

  return (
    <div className="flex gap-4 overflow-x-auto py-4 px-2">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActive(filter)}
          className={`px-4 py-2 rounded-full border ${
            active === filter ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};
export default LocalFilterBar;