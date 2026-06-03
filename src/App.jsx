import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import axios from "axios";

function App() {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(2);
  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`,
    );
    setUserData(response.data);
  };
  let printUserData = <h3 className="text-2xl font-semibold absolute top-1/2 left-1/2 -translate-1/2">Loading...</h3>;

  if (userData.length > 0) {
    printUserData = userData.map((value, index) => {
      return (
        <div key={index} className=" p-4">
          <a href={value.url} target="_blank">
            <img
              src={value.download_url}
              className=" w-64 h-50 object-cover rounded-xl"
              alt=""
            />
            <p className=" mt-3 text-center font-semibold text-md">
              {value.author}
            </p>
          </a>
        </div>
      );
    });
  }

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="p-4 text-white">
      <div className="flex flex-wrap">{printUserData}</div>
      <div className="flex justify-center gap-6 items-center p-4 fixed left-1/2 top-145 -translate-x-1/2">
        <button
          disabled={index === 2}
          className="bg-amber-300 cursor-pointer disabled:opacity-40 rounded text-black px-4 py-2 active:scale-95"
          onClick={() => {
            if (index > 1) {
              (setIndex(index - 1), setUserData([]));
            }
          }}
        >
          Prev
        </button>
        <p>page {index - 1}</p>
        <button
          className="bg-amber-300 cursor-pointer rounded text-black px-4 py-2 active:scale-95"
          onClick={() => {
            (setIndex(index + 1), setUserData([]));
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
