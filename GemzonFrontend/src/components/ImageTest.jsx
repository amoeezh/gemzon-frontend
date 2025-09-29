import React, { useState, useEffect } from "react";

const ImageComponent = () => {
  const [stoneImages, setStoneImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [Data, setData] = useState([]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch("http://192.168.36.67:8081/get-all-dp");
        const data = await response.json();

        if (response.ok) {
          setStoneImages(data);
          console.log("hi", data);
        } else {
          console.error(`Failed to fetch images. Status: ${response.status}`);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching images:", error);
        setLoading(false);
      }
    };

    fetchImages();
    const fetchData = async () => {
      try {
        const response = await fetch("http://192.168.36.67:8081/get-all");
        const data = await response.json();

        if (response.ok) {
          setData(data);
          console.log("Hello", Data);
        } else {
          console.error(`Failed to fetch images. Status: ${response.status}`);
        }

        //setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      {loading ? (
        <p>Loading images...</p>
      ) : (
        <div>
          {stoneImages.length === 0 ? (
            <p>No images found</p>
          ) : (
            <div>
              {stoneImages.map((image) => (
                <img
                  key={image.id} // Assuming each image has a unique identifier
                  src={`data:image/png;base64,${image.imageData}`} // Assuming the image data is in base64 format
                  alt={`Stone ${image.id}`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ImageComponent;
