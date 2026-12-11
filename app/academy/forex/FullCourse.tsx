// Version complète : rendue uniquement pour un navigateur autorisé (voir page.tsx).
// Composant serveur : les leçons 2 à 4 et les questions du quiz sont rendues ici, côté serveur,
// puis transmises à CourseShell et Quiz (composants client) sous forme de props.
// Elles ne figurent donc dans aucun fichier JavaScript public.
import "server-only";
import CourseShell from "./CourseShell";
import { LECON1 } from "./lecon1";
import { LECONS_2_4 } from "./lecons-2-4";
import Quiz from "./quiz";
import { QUESTIONS } from "./quiz-questions";

export default function FullCourse({ proprietaire = false, finAcces }: { proprietaire?: boolean; finAcces?: string }) {
  return <CourseShell sections={[LECON1, ...LECONS_2_4]} quiz={<Quiz questions={QUESTIONS} />} proprietaire={proprietaire} finAcces={finAcces} />;
}
