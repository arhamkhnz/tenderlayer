import { useState, type Ref } from "react";

import { CalendarIcon, XIcon } from "@keyline-icons/react";

import { Button } from "@tenderlayer/ui/components/button";
import { Calendar } from "@tenderlayer/ui/components/calendar";
import { InputGroup, InputGroupAddon, InputGroupButton } from "@tenderlayer/ui/components/input-group";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@tenderlayer/ui/components/popover";

type DatePickerProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  triggerRef?: Ref<HTMLButtonElement>;
  name?: string;
  min?: string;
  invalid?: boolean;
  describedBy?: string;
  disabled?: boolean;
};

function toCalendarDate(value: string) {
  if (!value) return undefined;
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

const dateFormatter = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" });

export function DatePicker({
  id,
  label,
  value,
  onChange,
  onBlur,
  triggerRef,
  name,
  min,
  invalid,
  describedBy,
  disabled,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const selected = toCalendarDate(value);
  const earliest = toCalendarDate(min ?? "");
  const [currentYear] = useState(() => new Date().getFullYear());
  const startMonth = earliest ?? new Date(Math.min(currentYear - 100, selected?.getFullYear() ?? currentYear), 0);
  const endMonth = new Date(
    Math.max(currentYear + 20, selected?.getFullYear() ?? currentYear, earliest?.getFullYear() ?? currentYear),
    11,
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <InputGroup>
        <PopoverTrigger
          ref={triggerRef}
          name={name}
          onBlur={onBlur}
          data-slot="input-group-control"
          render={
            <Button
              id={id}
              type="button"
              variant="ghost"
              data-placeholder={!selected}
              className="min-w-0 flex-1 justify-start border-0 font-normal data-[placeholder=true]:text-muted-foreground"
            />
          }
          aria-label={label}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          disabled={disabled}
        >
          <CalendarIcon data-icon="inline-start" />
          <span className="truncate">{selected ? dateFormatter.format(selected) : "Pick a date"}</span>
        </PopoverTrigger>
        {value && !disabled && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-xs"
              aria-label={`Clear ${label.toLowerCase()}`}
              title="Clear date"
              onClick={() => {
                document.getElementById(id)?.focus();
                onChange("");
                setOpen(false);
              }}
            >
              <XIcon aria-hidden="true" />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      <PopoverContent align="start" className="w-auto overflow-hidden p-0">
        <PopoverTitle className="sr-only">{label}</PopoverTitle>
        <Calendar
          mode="single"
          captionLayout="dropdown"
          startMonth={startMonth}
          endMonth={endMonth}
          selected={selected}
          defaultMonth={selected ?? earliest}
          disabled={disabled || (earliest ? { before: earliest } : undefined)}
          onSelect={(date) => {
            // Preserve the selected calendar day without converting it to a UTC instant.
            onChange(
              date
                ? `${String(date.getFullYear()).padStart(4, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
                : "",
            );
            setOpen(false);
          }}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  );
}
