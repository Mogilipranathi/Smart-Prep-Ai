import React, { useState } from "react";
import UploadComponent from "./UploadComponent";
import ViewPapersComponent from "./ViewPapersComponent";
import SummaryComponent from "./SummaryComponent";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("upload");

  const renderComponent = () => {
    switch (activeTab) {
      case "upload":
        return <UploadComponent />;
      case "view":
        return <ViewPapersComponent />;
      case "summary":
        return <SummaryComponent />;
      default:
        return null;
    }
  };
};

export default Profile;
