
"use client";

import { useState } from "react";

import GuidesHero from "./GuidesHero";
import GuidesSearch from "./GuidesSearch";
import GuidesFilters from "./GuidesFilters";
import GuidesGrid from "./GuidesGrid";

export default function GuidesPageContent() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("Todas");

  return (
    <main className="aqua-guides">
      <GuidesHero />

      <GuidesSearch
        value={search}
        onChange={setSearch}
      />

      <GuidesFilters
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <GuidesGrid
        search={search}
        selectedCategory={selectedCategory}
      />
    </main>
  );
}
