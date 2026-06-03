import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import axios from "axios";

function App() {
  const [userData, setUserData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentData = userData.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(userData.length / itemsPerPage);
  const getData = async () => {
    const response = await axios.get(
      "https://picsum.photos/v2/list?page=3&limit=32",
    );
    setUserData(response.data);
  };
  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="p-4 text-white">
      <div className="flex flex-wrap">
        {currentData.length > 0 ? (
          currentData.map((value, index) => (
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

      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="px-4 py-2 bg-gray-700 rounded-lg disabled:opacity-40"
        >
          Prev
        </button>
        <span className="text-gray-400">
          {currentPage} / {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="px-4 py-2 bg-gray-700 rounded-lg disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
