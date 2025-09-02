

export default function Dropdown({ label, options, onSelect}) {
    return (
        <div className="mt-4">
            <label className="block mb-2 font-bold">{label}</label>
            <select
              className="p-2 border rounded w-60"
              onChange={(e) => onSelect(e.target.value)}
            >
              <option value="">Select {label}</option>
              {options.map((opt, i) => (
                <option key={i} value={opt}>{opt}</option>
              ))}
            </select>
        </div>
    );
}