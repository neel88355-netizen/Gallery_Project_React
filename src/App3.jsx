import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import axios from "axios";

function App() {
  const [userData, setUserData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const itemsPerPage = 8;
  const getData = async () => {
    const response = await axios.get(
      "https://picsum.photos/v2/list?page=3&limit=32",
    );
    setUserData(response.data);
  };
  useEffect(() => {
    getData();
  }, []);
  const filteredData = userData.filter((value) =>
    value.author.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredData.slice(start, start + itemsPerPage);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="p-4 text-white">
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search by author..."
          value={searchQuery}
          onChange={handleSearch}
          className="w-80 px-4 py-2 rounded-lg bg-gray-700 text-white outline-none"
        />
      </div>
      <div className="flex flex-wrap">
        {currentItems.length > 0 ? (
          currentItems.map((value, index) => (
            <div key={index} className="p-4">
              <a href={value.url} target="_blank">
                <img
                  src={value.download_url}
                  className="w-81 h-85 object-cover rounded-xl"
                  alt=""
                />
                <p className="mt-3 text-center font-semibold text-md">
                  {value.author}
                </p>
              </a>
            </div>
          ))
        ) : (
          <p>Data Not Available</p>
        )}
      </div>

      {/* Prev / Next only */}
      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          onClick={() => setCurrentPage((p) => p - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-700 rounded-lg disabled:opacity-40"
        >
          Prev
        </button>

        <span className="text-gray-400">
          {currentPage} / {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage((p) => p + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-700 rounded-lg disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
