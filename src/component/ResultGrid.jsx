import React, { useEffect } from "react";
import ResultCard from "./ResultCard";
import { fetchPhotos, fetchGif, fetchVideos } from "../api/mediaApi";
import {
  setError,
  setLoading,
  setResults,
} from "../redux/features/searchSlice";
import { useDispatch, useSelector } from "react-redux";

const ResultGrid = () => {
  const dispatch = useDispatch();

  const { activeTab, query, results, error, loading } = useSelector(
    (state) => state.search
  );

  useEffect(() => {
    if (!query) return; // ✅ fixed

    const getData = async () => {
      try {
        dispatch(setLoading(true)); // ✅ fixed

        let data = [];

        if (activeTab === "Photos") {
          const response = await fetchPhotos(query);
          data = response.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description,
            thumbnail: item.urls.small,
            src: item.urls.full,
            url:item.links.html
          }));
        }

        if (activeTab === "GIF") {
          const response = await fetchGif(query);
          data = response.results.map((item) => ({
            id: item.id,
            type: "gif",
            title: item.title || "gif",
            thumbnail: item.media_formats.tinygif.url,
            src: item.media_formats.gif.url,
            url: item.url
          }));
        }

        if (activeTab === "Videos") {
          const response = await fetchVideos(query);
          data = response.videos.map((item) => ({
            id: item.id,
            type: "video",
            title: item.user?.name || "Video",
            thumbnail: item.image,
            src: item.video_files[0].link,
            url:item.url
            
          }));
        }

        dispatch(setResults(data));
        dispatch(setLoading(false)); // ✅ fixed
      } catch (error) {
        dispatch(setError(error.message));
        dispatch(setLoading(false)); // ✅ fixed
      }
    };
    

    getData();
  }, [activeTab, query, dispatch]);

  if (loading) return <h1>Loading...</h1>;
  if (error) return <h1>Error: {error}</h1>;

  return (
    <div className="flex justify-center px-10 flex-wrap gap-5 rounded overflow-auto">
      {results.map((item, idx) => {
        return (
          <div key={idx}>
            <ResultCard item={item} />
          </div>
        );
      })}
    </div>
  );
};

export default ResultGrid;