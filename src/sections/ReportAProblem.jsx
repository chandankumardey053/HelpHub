import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { TiTick } from "react-icons/ti";
import { MdErrorOutline, MdLocationOn } from "react-icons/md";
import { FaCloudUploadAlt } from "react-icons/fa";

const ReportAProblem = () => {
  const [image, setImage] = useState(null);
  const [url, setUrl] = useState("");
  const [isUploaded, setIsUploaded] = useState(false);
  const [location, setLocation] = useState("Detecting location...");
  const [problemType, setProblemType] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // 🧭 Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setLocation(`Lat: ${latitude.toFixed(3)}, Lng: ${longitude.toFixed(3)}`);
        },
        () => setLocation("Unable to detect location")
      );
    } else {
      setLocation("Geolocation not supported");
    }
  }, []);

  // ☁️ Upload Image to Cloudinary
  const uploadImage = async () => {
    if (!image) {
      toast("Please select an image first!", {
        icon: <MdErrorOutline />,
        style: { backgroundColor: "red", color: "white" },
      });
      return;
    }

    setLoading(true);
    const data = new FormData();
    data.append("file", image);
    data.append("upload_preset", "dquhi2lbk");
    data.append("cloud_name", "dquhi2lbk");

    try {
      const res = await fetch("https://api.cloudinary.com/v1_1/dquhi2lbk/image/upload", {
        method: "POST",
        body: data,
      });

      const file = await res.json();
      if (file.secure_url) {
        setUrl(file.secure_url);
        setIsUploaded(true);
        toast("Image Uploaded Successfully", {
          icon: <TiTick />,
          style: { backgroundColor: "green", color: "white" },
        });
      } else {
        toast("Error uploading image", {
          icon: <MdErrorOutline />,
          style: { backgroundColor: "red", color: "white" },
        });
      }
    } catch (err) {
      console.error("Upload error:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🚨 Handle submit
  const handleSubmit = () => {
    if (!problemType || !description) {
      toast("Please fill all fields!", {
        icon: <MdErrorOutline />,
        style: { backgroundColor: "red", color: "white" },
      });
      return;
    }

    toast("Report submitted successfully", {
      icon: <TiTick />,
      style: { backgroundColor: "green", color: "white" },
    });

    setTimeout(() => navigate("/"), 1500);
  };

  return (
    <div className="w-full pt-25 min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-black flex flex-col items-center justify-center py-8 px-4 text-white">
      <Toaster />

      <div className="bg-white text-black w-full max-w-2xl rounded-2xl shadow-lg p-6 md:p-8 relative">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
          🆘 Report a Problem
        </h1>

        {/* Problem Type */}
        <div className="mb-4">
          <label className="font-semibold block mb-2">Problem Type:</label>
          <select
            value={problemType}
            onChange={(e) => setProblemType(e.target.value)}
            className="w-full border border-blue-500 rounded-lg p-2"
          >
            <option value="">-- Select Type --</option>
            <option value="Fire">🔥 Fire</option>
            <option value="Flood">🌊 Flood</option>
            <option value="Accident">🚗 Accident</option>
            <option value="Earthquake">🌍 Earthquake</option>
            <option value="Landslide">🏔️ Landslide</option>
            <option value="Other">⚠️ Other</option>
          </select>
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="font-semibold block mb-2">Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the situation..."
            className="w-full border border-blue-500 rounded-lg p-2 h-24"
          ></textarea>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 mb-4 text-blue-700 font-medium">
          <MdLocationOn className="text-xl" />
          <span>{location}</span>
        </div>

        {/* File Upload */}
        <div className="flex flex-col gap-3 mb-4">
          <label className="font-semibold">Upload Image:</label>
          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="file:py-2 file:px-4 file:border border-1 border-blue-600 file:rounded file:text-sm file:cursor-pointer file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <button
            onClick={uploadImage}
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2"
          >
            <FaCloudUploadAlt />
            {loading ? "Uploading..." : "Upload Image"}
          </button>
        </div>

        {/* Uploaded Image Preview */}
        {url && (
          <div className="mt-4 text-center">
            <p className="font-semibold mb-2">Uploaded Image:</p>
            <img
              src={url}
              alt="uploaded"
              className="w-40 h-40 object-cover rounded-lg border mx-auto"
            />
          </div>
        )}

        {/* Submit Button */}
        <div className="flex items-center justify-center mt-6">
          <button
            onClick={handleSubmit}
            className="bg-green-600 hover:bg-green-700 text-white py-2 px-6 rounded-lg font-semibold"
          >
            Submit Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportAProblem;
