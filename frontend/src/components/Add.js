import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
export default function Add() {
  const [result, setResult] = useState("");
  const [searchres, setSearchres] = useState({});
  const [favourite, setFavourite] = useState({});
  const navigate = useNavigate();
  useEffect(() => {
    document.title = "Add Favourite";
  }, []);
  function handlereq(e) {
    e.preventDefault();
    axios.get(`https://api.npms.io/v2/search?q=reactjs`).then(
      (response) => {
        // console.log(response.data.results);
        // console.log(response.data.results[0].package.name);
        let sea = response.data.results;
        let ans = [];
        sea.forEach((ele) => {
          let st = ele.package.name;
          // console.log(st + "we are searching for" + result + "r");
          if (st.includes(result)) {
            ans.push(st);
          }
        });
        console.log("results of search are");
        console.log(ans);
        setSearchres(ans);
      },
      (err) => {
        // console.log("eroorrrrrrrrrrrrrrrrrrr");
        console.error(err);
      }
    );
  }
  const handlesearch = (e) => {
    e.preventDefault(); // Prevent default form behavior

    console.log(favourite);

    const existingFavourites =
      JSON.parse(localStorage.getItem("favourites")) || [];
    //check whether this favourite exist  in the existing favouritelist
    var insert = true;
    existingFavourites.forEach((e) => {
      console.log(e.favname);
      if (e.favname === favourite.favname) {
        alert("already inserted");
        insert = false;
      }
    });

    // Add the current favourite object to the array
    if (insert === true) {
      const updatedFavourites = [...existingFavourites, favourite];

      // Store the updated array back in localStorage
      localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
      navigate("/");
    }
    // setFavourite(favourite);
    // localStorage.setItem("favourite", favourite);
  };
  // function setfavname(item){
  //   setFavourite(...favourite,favname:item);
  // }

  return (
    <div class="row">
      <div class="col-6 mx-auto mt-3 form-row  ">
        <form onSubmit={handlereq} class=" d-flex col-auto">
          {" "}
          <input
            type="text"
            class=" form-control mb-2 width-90"
            id="d"
            placeholder="Enter dependency"
            onChange={(e) => {
              setResult(() => e.target.value);
            }}
          />
          <div class="mx-1 col-auto">
            <button type="submit" class="btn btn-primary">
              Search
            </button>
          </div>
        </form>

        <form onSubmit={handlesearch} action={"/"}>
          {" "}
          <div
            data-bs-spy="scroll"
            class="overflow-auto"
            style={{ height: "80px" }}
          >
            {searchres.length > 0 ? (
              searchres.map((item) => (
                <div>
                  <input
                    type="radio" // Use radio button for single selection behavior
                    name="favourite" // Group all inputs together
                    value={item}
                    className="form-check-input"
                    onChange={(e) =>
                      setFavourite({ ...favourite, favname: e.target.value })
                    }
                  />
                  <label className="form-check-label">{item}</label>
                </div>
              ))
            ) : (
              <div></div>
            )}
          </div>
          <div class="form-group">
            <label for="exampleFormControlTextarea1">
              why is this your favourite
            </label>
            <textarea
              class="form-control"
              id="exampleFormControlTextarea1"
              rows="3"
              onChange={(e) => {
                setFavourite({ ...favourite, y: e.target.value });
              }}
              required
            ></textarea>
          </div>
          <button type="submit" class="btn btn-primary">
            Add as Favourite
          </button>
        </form>
      </div>
    </div>
  );
}
