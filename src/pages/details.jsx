import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = "6c24036a3039c96a62d077159677d9ba";

export default function MovieDetail() {
  const [movie, setMovie] = useState();
  const [loading, setLoading] = useState(true);

useEffect(()=> {
  async function getEachMovie() {
    console.log("Movie Get")
    try{
       const res = await axios.get(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`)
       setMovie(res.data)
       setLoading(true)
       console.log("details",setMovie)
    }
    catch(err){
      console.log(err)
    }
  } getEachMovie()
}, [movie])

  return (
    <div style={{ padding: "20px" }}>
      
    </div>
  );
}
