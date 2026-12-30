import { useId } from "react";
import { Label } from "@/components/ui/label";
import OptionSelect from "./OptionSelect";

function SelectField({ label, ...props }) {
  const id = useId();

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <OptionSelect id={id} className="w-full" {...props} />
    </div>
  );
}

export default SelectField;
