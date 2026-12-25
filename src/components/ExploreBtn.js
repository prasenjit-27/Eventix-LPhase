"use client";

import posthog from "posthog-js";


const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mt-10 mx-auto">
      <a
        href="#events"
        onClick={() => posthog.capture("explore_events_clicked", { source: "hero" })}
      >
        Explore Events

        <img src="/icons/arrow-down.svg" alt="" width={24} height={24}/>
      </a>
    </button>
  )
}

export default ExploreBtn