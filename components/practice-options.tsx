import { Checkbox } from "@/components/ui/checkbox"
import {
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";

export function PracticeOptions() {
  return (
    <div className="max-w-2xl">
        <header>
            <h3 className="text-2xl font-bold">Practice Options</h3>
        </header>
        <Separator></Separator>
        <form className="my-2">
            <div className="flex items-center gap-2">
                <Checkbox
                    defaultChecked
                />
                <FieldLabel className="items-center">Use macrons</FieldLabel>
            </div>
            <FieldSet className="my-2">
                <FieldLegend>Test Sets</FieldLegend>
                <div className="flex flex-wrap gap-x-6 gap-y-2 ml-3">
                    <div className="flex items-center gap-2">
                        <Checkbox
                            defaultChecked
                        />
                        <FieldLabel className="items-center">1st Declension</FieldLabel>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            defaultChecked
                        />
                        <FieldLabel className="items-center">2nd Declension</FieldLabel>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            defaultChecked
                        />
                        <FieldLabel className="items-center">3rd Declension</FieldLabel>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            defaultChecked
                        />
                        <FieldLabel className="items-center">4th Declension</FieldLabel>
                    </div>
                    <div className="flex items-center gap-2">
                        <Checkbox
                            defaultChecked
                        />
                        <FieldLabel className="items-center">5th Declension</FieldLabel>
                    </div>
                </div>
            </FieldSet>
            <Button className="w-full" type="submit">Start</Button>
        </form>
    </div>
  )
}
