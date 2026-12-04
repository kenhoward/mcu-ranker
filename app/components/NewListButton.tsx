"use client";

import { useState } from "react";

const TROLL_GIF_URL = "https://media.giphy.com/media/oQ8HZeSXpoasw/giphy.gif";

export default function NewListButton() {
  // Plain component state, so the label resets to "New list" on refresh.
  const [hasBeenClicked, setHasBeenClicked] = useState(false);

  const handleClick = async () => {
    setHasBeenClicked(true);

    // Loaded on click so SweetAlert2 stays out of the initial bundle.
    const { default: Swal } = await import("sweetalert2");

    await Swal.fire({
      theme: "dark",
      imageUrl: TROLL_GIF_URL,
      imageWidth: 276,
      imageHeight: 416,
      imageAlt: "Star-Lord flipping the bird",
      confirmButtonText: "Tomátela!",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-xl bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-zinc-200"
    >
      {hasBeenClicked ? "Sean's Fave Actor" : "New list"}
    </button>
  );
}
