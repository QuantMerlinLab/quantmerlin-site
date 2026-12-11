"use client";

// Aperçu public : introduction + leçon 1. Les leçons 2 à 4 et le quiz ne sont pas importés ici.
import CourseShell from "./CourseShell";
import { LECON1 } from "./lecon1";

const VERROUILLE = [
  { id: "2", title: "Comprendre les taux de change" },
  { id: "3", title: "La véritable taille du marché" },
  { id: "4", title: "Le fonctionnement mondial du Forex" },
];

export default function PreviewCourse() {
  return <CourseShell sections={[LECON1]} locked={VERROUILLE} />;
}
