import React from "react";

export default function s() {
  return (
    <div>
      <h1>Welcome to Favourite NPM packages</h1>
      <div
        class=" text-center "
        style={{ backgroundColor: "#f1f1f1", height: 600 }}
      >
        <h3 class="mt-4">No favourite packages found </h3>
        <a href="/add">
          <button type="submit" class="btn btn-primary">
            Add favourite
          </button>
        </a>
      </div>
    </div>
  );
}
