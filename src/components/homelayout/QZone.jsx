import React from "react";
import swimmingImage from "../../assets/swimming.png";
import classImage from "../../assets/class.png";
import PalyImage from "../../assets/playground.png";

const QZone = () => {
  return (
    <div className="bg-base-200 p-3">
      <h2 className="font-bold mb-5">QZone</h2>
      <div className="">
        <img src={swimmingImage} alt="" />
        <img src={classImage} alt="" />
        <img src={PalyImage} alt="" />
      </div>
    </div>
  );
};

export default QZone;
