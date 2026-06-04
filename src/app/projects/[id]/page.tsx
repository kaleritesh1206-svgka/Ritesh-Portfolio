"use client";

import React, { use } from "react";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  // We resolve params to conform to the layout expectations, 
  // though ProjectCaseStudy is currently hardcoded to match the user's image exactly.
  const resolvedParams = use(params);

  return <ProjectCaseStudy projectId={resolvedParams.id} />;
}
