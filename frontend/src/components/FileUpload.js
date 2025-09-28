import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const FileUpload = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [cloudinaryUrl, setCloudinaryUrl] = useState("");

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) {
            toast.error("Please select a file!");
            return;
        }

        setUploading(true);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await axios.post("http://localhost:3000/upload", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setCloudinaryUrl(response.data.cloudinaryUrl);
            toast.success("✅ File uploaded successfully!");
        } catch (error) {
            toast.error("❌ Upload failed!");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="container">
            <h2>📤 Upload a File</h2>
            <input type="file" onChange={handleFileChange} />
            <button onClick={handleUpload} disabled={uploading}>
                {uploading ? "Uploading..." : "Upload"}
            </button>
            {cloudinaryUrl && (
                <p>
                    ✅ File URL:{" "}
                    <a href={cloudinaryUrl} target="_blank" rel="noopener noreferrer">
                        {cloudinaryUrl}
                    </a>
                </p>
            )}
            <ToastContainer />
        </div>
    );
};

export default FileUpload;
