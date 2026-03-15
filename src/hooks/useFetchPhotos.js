import { useEffect, useState } from "react";
import axios from "axios";
function useFetchPhotos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          "https://picsum.photos/v2/list?limit=30",
        );
        setPhotos(response.data);
      } catch (error) {
        console.error("Error fetching photos:", error);
        setError(error);
      }
      setLoading(false);
    };

    fetchPhotos();
  }, []);

  return { photos, loading, error };
}

export default useFetchPhotos;
