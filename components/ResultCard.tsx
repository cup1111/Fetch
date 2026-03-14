"use client";

import { getBreedRisk, PetType, AGE_OPTIONS, type AgeRange } from "@/data/pet-risk-data";

interface ResultCardProps {
  petType: PetType;
  breed: string;
  age: string;
  onReset?: () => void;
}

export default function ResultCard({ petType, breed, age, onReset }: ResultCardProps) {
  const breedRisk = getBreedRisk(petType, breed);

  if (!breedRisk || !petType || !breed || !age) {
    return null;
  }

  const { commonConditions, costRanges, ageConsiderations } = breedRisk;
  const ageLabel = AGE_OPTIONS.find((o) => o.value === age)?.label ?? age;
  const ageNote = ageConsiderations?.[age as AgeRange];

  return (
    <section className="max-w-xl mx-auto px-4 py-8">
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {breed} at {ageLabel} commonly faces:
        </h3>
        <ul className="space-y-2 mb-4">
          {commonConditions.map((condition, i) => (
            <li key={i} className="flex items-start gap-2 text-gray-700">
              <span className="text-green-500 mt-0.5">•</span>
              <span>{condition} — {costRanges[i] ?? ""}</span>
            </li>
          ))}
        </ul>
        {ageNote && (
          <p className="text-sm text-gray-600 mb-4 italic">
            {ageNote}
          </p>
        )}
        <p className="text-gray-700 font-medium mb-4">
          One emergency could set you back thousands. 🐾
        </p>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="text-sm text-green-600 hover:text-green-700 font-medium"
          >
            Try another pet →
          </button>
        )}
      </div>
    </section>
  );
}
