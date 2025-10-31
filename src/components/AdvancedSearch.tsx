import { useEffect, useState } from "react";
import Fuse from "fuse.js";
import { getCustomers } from "../api";

function AdvancedSearch() {
  const [filters, setFilters] = useState({
    name: "",
    city: "",
    maritalStatus: "",
    dobFrom: "",
    dobTo: "",
  });
  const [customers, setCustomers] = useState<any[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Load all customers
  useEffect(() => {
    async function loadAll() {
      setLoading(true);
      try {
        const data = await getCustomers("");
        setCustomers(data);
        setResults(data);
      } finally {
        setLoading(false);
      }
    }
    loadAll();
  }, []);

  // Handle input changes
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Fuzzy search with debounce
  useEffect(() => {
    const delay = setTimeout(() => applyFilters(), 350);
    return () => clearTimeout(delay);
  }, [filters]);

  const applyFilters = () => {
    const fuse = new Fuse(customers, {
      keys: [
        "firstName",
        "lastName",
        "emails.address",
        "phones.number",
        "addresses.city",
        "addresses.state",
        "maritalStatus",
      ],
      includeScore: true,
      threshold: 0.35,
    });

    const terms = [filters.name, filters.city, filters.maritalStatus].filter(Boolean);

    if (terms.length === 0 && !filters.dobFrom && !filters.dobTo) {
      setResults(customers);
      return;
    }

    let filtered = customers;
    if (terms.length > 0) {
      const query = terms.join(" ");
      const matches = fuse.search(query);
      filtered = matches.map((m) => m.item);
    }

    if (filters.dobFrom || filters.dobTo) {
      const from = filters.dobFrom ? new Date(filters.dobFrom) : null;
      const to = filters.dobTo ? new Date(filters.dobTo) : null;
      filtered = filtered.filter((c) => {
        const dob = new Date(c.dateOfBirth);
        return (!from || dob >= from) && (!to || dob <= to);
      });
    }

    setResults(filtered);
  };

  const highlightText = (text: string, query: string) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    return text.replace(regex, "<mark class='bg-yellow-300 dark:bg-yellow-400 text-black'>$1</mark>");
  };

  return (
    <div className="p-8 max-w-6xl mx-auto text-gray-800 dark:text-[#f5f0e8] transition-colors duration-500 bg-[#f9f6f2] dark:bg-[#26221d] min-h-screen">
      <h1 className="text-3xl font-semibold mb-6">Customer Search</h1>

      {/* Filters */}
      <div className="bg-[#f5efe6] dark:bg-[#2a251f] shadow-md rounded-lg p-6 mb-6 border border-[#e0d8cf] dark:border-[#3a3025]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            name="name"
            placeholder="Search by name"
            className="border border-[#d6cec3] bg-white dark:bg-[#3b342d] text-gray-800 dark:text-[#f1eee9] rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#bfa98a] placeholder:text-gray-400 dark:placeholder:text-gray-500"
            value={filters.name}
            onChange={handleChange}
          />
          <input
            name="city"
            placeholder="City"
            className="border border-[#d6cec3] bg-white dark:bg-[#3b342d] text-gray-800 dark:text-[#f1eee9] rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#bfa98a] placeholder:text-gray-400 dark:placeholder:text-gray-500"
            value={filters.city}
            onChange={handleChange}
          />
          <select
            name="maritalStatus"
            className="border border-[#d6cec3] bg-white dark:bg-[#3b342d] text-gray-800 dark:text-[#f1eee9] rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#bfa98a]"
            value={filters.maritalStatus}
            onChange={handleChange}
          >
            <option value="">Marital Status</option>
            <option value="Married">Married</option>
            <option value="Single">Single</option>
            <option value="Divorced">Divorced</option>
          </select>
          <div className="flex gap-2">
            <input
              name="dobFrom"
              type="date"
              className="border border-[#d6cec3] bg-white dark:bg-[#3b342d] text-gray-800 dark:text-[#f1eee9] rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-[#bfa98a]"
              value={filters.dobFrom}
              onChange={handleChange}
            />
            <input
              name="dobTo"
              type="date"
              className="border border-[#d6cec3] bg-white dark:bg-[#3b342d] text-gray-800 dark:text-[#f1eee9] rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-[#bfa98a]"
              value={filters.dobTo}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : results.length === 0 ? (
        <p className="text-gray-500">No customers found.</p>
      ) : (
        <div className="space-y-4">
          {results.map((c) => (
            <div
              key={c.id}
              className="bg-[#fcfaf7] dark:bg-[#2a251f] border border-[#e5ddd2] dark:border-[#3a3025] rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 p-5"
            >
              <h2
                className="text-lg font-semibold text-gray-800 dark:text-[#f9f6f1]"
                dangerouslySetInnerHTML={{
                  __html: highlightText(`${c.firstName} ${c.lastName}`, filters.name),
                }}
              ></h2>
              <p
                className="text-sm text-gray-600 dark:text-[#d2c4ad]"
                dangerouslySetInnerHTML={{
                  __html: highlightText(
                    `${c.emails?.[0]?.address ?? "No Email"} · ${
                      c.phones?.[0]?.number ?? "No Phone"
                    }`,
                    filters.name
                  ),
                }}
              ></p>
              <p className="text-xs text-gray-500 dark:text-[#c9b99f] mt-1">
                {c.addresses?.[0]?.city ?? ""} · {c.maritalStatus} ·{" "}
                {new Date(c.dateOfBirth).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdvancedSearch;
