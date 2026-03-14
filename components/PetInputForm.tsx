"use client";

import {
  PetType,
  AGE_OPTIONS,
  getBreedsForPetType,
} from "@/data/pet-risk-data";

interface PetInputFormProps {
  petType: PetType | "";
  breed: string;
  age: string;
  onPetTypeChange: (value: PetType | "") => void;
  onBreedChange: (value: string) => void;
  onAgeChange: (value: string) => void;
  onSubmit: () => void;
  onReset?: () => void;
  showResult?: boolean;
}

export default function PetInputForm({
  petType,
  breed,
  age,
  onPetTypeChange,
  onBreedChange,
  onAgeChange,
  onSubmit,
  showResult = false,
}: PetInputFormProps) {
  const breeds = getBreedsForPetType(petType);

  return (
    <section className="max-w-md mx-auto px-4 py-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
        Tell us about your pet
      </h2>
      <div className="space-y-4">
        <div>
          <label
            htmlFor="pet-type"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Pet type
          </label>
          <select
            id="pet-type"
            value={petType}
            onChange={(e) => {
              const value = e.target.value as PetType | "";
              onPetTypeChange(value);
              onBreedChange("");
              onAgeChange("");
            }}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-green-500 focus:ring-1 focus:ring-green-500"
          >
            <option value="">Select pet type</option>
            <option value="dog">🐶 Dog</option>
            <option value="cat">🐱 Cat</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="breed"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Breed
          </label>
          <select
            id="breed"
            value={breed}
            onChange={(e) => onBreedChange(e.target.value)}
            disabled={!petType}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-green-500 focus:ring-1 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="">Select breed</option>
            {breeds.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="age"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Age
          </label>
          <select
            id="age"
            value={age}
            onChange={(e) => onAgeChange(e.target.value)}
            disabled={!petType}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-green-500 focus:ring-1 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="">Select age range</option>
            {AGE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {petType && breed && age && (
          <button
            type="button"
            onClick={onSubmit}
            className="w-full mt-4 rounded-lg bg-green-600 px-4 py-3 font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50"
          >
            {showResult ? "Update results" : "See my pet's risks"}
          </button>
        )}
      </div>
    </section>
  );
}
