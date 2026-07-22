import React from "react";
import "./AchievementCard.scss";
import {openUrlInNewTab, withDarkMode} from "../../utils";

export default function AchievementCard({cardInfo, isDark}) {
  return (
    <div className={withDarkMode(isDark, "certificate-card")}>
      <div className="certificate-image-div">
        <img
          src={cardInfo.image}
          alt={cardInfo.imageAlt || "Card Thumbnail"}
          className="card-image"
        ></img>
      </div>
      <div className="certificate-detail-div">
        <h5 className={withDarkMode(isDark, "card-title")}>{cardInfo.title}</h5>
        <p className={withDarkMode(isDark, "card-subtitle")}>
          {cardInfo.description}
        </p>
      </div>
      <div className="certificate-card-footer">
        {cardInfo.footer.map((v, i) => {
          return (
            <span
              key={i}
              className={withDarkMode(isDark, "certificate-tag")}
              onClick={() => openUrlInNewTab(v.url, v.name)}
            >
              {v.name}
            </span>
          );
        })}
      </div>
    </div>
  );
}
