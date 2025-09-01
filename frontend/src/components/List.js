import React from "react";

export default function List({ favourites, setFavourites }) {
  const handleDelete = (favn) => {
    // Show confirmation dialog
    const confirmed = window.confirm(
      "Are you sure you want to delete this favourite?"
    ); //modal or dialog

    if (confirmed) {
      const updatedFavourites = favourites.filter((e) => e.favname !== favn);

      localStorage.setItem("favourites", JSON.stringify(updatedFavourites));

      setFavourites(updatedFavourites);
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center px-3">
        <h1>Welcome to Favourite NPM Packages</h1>
        <a href="/add">
          <button type="submit" className="btn btn-primary">
            Add Favourite
          </button>
        </a>
      </div>
      <div
        className="align-items-center px-3"
        style={{ backgroundColor: "#f1f1f1", height: 600 }}
      >
        <ul>
          {favourites.map((fav, index) => (
            <li key={index} className="d-flex justify-content-between">
              <h4>
                {index + 1}. {fav.favname}
              </h4>
              <button
                className="px-5"
                onClick={() => handleDelete(fav.favname)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
