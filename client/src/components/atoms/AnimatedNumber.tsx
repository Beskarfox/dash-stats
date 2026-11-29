import { useAnimatedNumber } from "@/hooks/useAnimatedNumber";

// A number that glides to its new value when it changes
export const AnimatedNumber = ({ value }: { value: number }) => {
  const shown = useAnimatedNumber(value);
  return <>{Math.round(shown).toLocaleString("fr-FR")}</>;
};
