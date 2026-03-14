"use client";

import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import PetInputForm from "@/components/PetInputForm";
import ResultCard from "@/components/ResultCard";
import CTASection from "@/components/CTASection";
import type { PetType } from "@/data/pet-risk-data";

export default function Home() {
  const [petType, setPetType] = useState<PetType | "">("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = () => {
    if (petType && breed && age) {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setPetType("");
    setBreed("");
    setAge("");
    setShowResult(false);
  };

  const hasValidSelection = petType && breed && age;

  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <section className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 max-w-2xl mx-auto">
        <PetInputForm
          petType={petType}
          breed={breed}
          age={age}
          onPetTypeChange={(v) => {
            setPetType(v);
            setBreed("");
            setAge("");
            setShowResult(false);
          }}
          onBreedChange={(v) => {
            setBreed(v);
            setShowResult(false);
          }}
          onAgeChange={(v) => {
            setAge(v);
            setShowResult(false);
          }}
          onSubmit={handleSubmit}
          onReset={handleReset}
          showResult={showResult}
        />
        {showResult && hasValidSelection && (
          <ResultCard
            petType={petType as PetType}
            breed={breed}
            age={age}
            onReset={handleReset}
          />
        )}
      </section>
      <CTASection />
    </main>
  );
}
