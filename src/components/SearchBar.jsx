

export default function SearchBar({ onSearch }) {
    return (
        <div className="flex justify-center mt-6">
            <input
              type="text"
              placeholder="Search Formations, drills, players..."
              className="p-2 border rounded w-80"
              onChange={(e) => onSearch(e.target.value)}
            />
        </div>
    );
}