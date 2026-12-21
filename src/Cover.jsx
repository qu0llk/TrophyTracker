import React from "react"

function showBackup(event) {
  const image = event.currentTarget
  if (image.src.endsWith("library_600x900.jpg")) {
    image.src = image.src.replace("library_600x900.jpg", "header.jpg")
    image.style.objectFit = "contain"
  }
}

export default function Cover({ game }) {
  const url = "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/"
  return <img src={url + game.id + "/library_600x900.jpg"} alt="" onError={showBackup} />
}
