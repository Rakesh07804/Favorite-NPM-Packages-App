import React, { useEffect, useState } from "react";
import List from "./List";
import NoData from "./NoData";
export default function Home() {
  const [favourites, setFavourites] = useState([]);
  useEffect(() => {
    // Retrieve and parse the favourites array from localStorage
    const storedFavourites =
      JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(storedFavourites);
  }, []);

  return (
    <div>
      {favourites.length > 0 ? (
        <List favourites={favourites} setFavourites={setFavourites} />
      ) : (
        <NoData />
      )}
    </div>
  );
}
