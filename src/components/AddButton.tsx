import { addToBag } from "../lib/bag";
import { Button } from "./Button";

export const AddButton = ({ code, name, className }: { code: string; name: string; className?: string }) => (
  <Button look="outline" aria-label={`Add ${name} to bag`} onClick={() => addToBag(code)} className={className}>
    Add to bag
  </Button>
);
