import React, { useState } from "react";
import { CalendarDays, Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

import { options } from "@/lib/data";

const DateTimeFilter = ({ dateQuery, setDateQuery }) =>{
    const [open, setOpen] = useState(false);

  const current = options.find((o) => o.value === dateQuery);
    return (
    <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
    render={
      <Button
        variant="outline"
        size="lg"
        role="combobox"
        aria-expanded={open}
      />
    }
  >
    {current?.label ?? options[0].label}
    <ChevronsUpDown className="size-4 opacity-50" />
  </PopoverTrigger>

      <PopoverContent className="w-[190px] p-0" align="end">
        <Command>
          <CommandList>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.label}
                  onSelect={() => {
                    setDateQuery(option.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "cursor-pointer transition-colors duration-150",
                    "hover:bg-primary hover:text-primary-foreground",
                    "data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground",
                    dateQuery === option.value && "font-semibold text-primary"
  )}
                >
                  {option.label}
                  <Check
                    className={cn(
                      "ml-auto size-4",
                      dateQuery === option.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default DateTimeFilter