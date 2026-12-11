"use client";

import React, { useState } from "react";
import type { CmsData } from "@/types/cms";
import { AboutClub } from "./AboutClub";
import { AdminDock } from "./cms/AdminDock";
import { CmsProvider } from "./cms/CmsContext";
import { VisualInspector } from "./cms/VisualInspector";
import { FaqSection } from "./FaqSection";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { GroupsSchedule } from "./GroupsSchedule";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { NewsCompetition } from "./NewsCompetition";
import { TrialContactForm } from "./TrialContactForm";
import { Venues } from "./Venues";
import { WhatsAppButton } from "./WhatsAppButton";

interface ClubLandingProps {
  initialData: CmsData;
  initialIsAdmin: boolean;
  initialUsername?: string;
}

export function ClubLanding({
  initialData,
  initialIsAdmin,
  initialUsername,
}: ClubLandingProps) {
  const [selectedGroupId, setSelectedGroupId] = useState<string>("");

  const scrollToTrialForm = (groupId?: string) => {
    if (groupId) {
      setSelectedGroupId(groupId);
    }
    const element = document.getElementById("contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <CmsProvider
      initialData={initialData}
      initialIsAdmin={initialIsAdmin}
      initialUsername={initialUsername}
    >
      <div className="min-h-screen bg-[#0B0F19] text-slate-50 selection:bg-emerald-500/30 selection:text-emerald-200">
        <Navbar onTrialClick={() => scrollToTrialForm()} />
        <main>
          <Hero onTrialClick={() => scrollToTrialForm()} />
          <AboutClub />
          <GroupsSchedule onSelectGroupForTrial={(groupId) => scrollToTrialForm(groupId)} />
          <Venues />
          <NewsCompetition />
          <Gallery />
          <TrialContactForm preselectedGroupId={selectedGroupId} />
          <FaqSection />
        </main>
        <Footer />
        <WhatsAppButton />
        <VisualInspector />
        <AdminDock />
      </div>
    </CmsProvider>
  );
}
