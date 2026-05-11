"use client";

import type { DateValue } from "@internationalized/date";

import { Calendar, DateField, DatePicker } from "@heroui/react";
import { useEffect, useState } from "react";

type Props = {
  initialDate: DateValue | null;
  onDateChange: (date: DateValue | null) => void;
};

const ReportDate = ({ initialDate, onDateChange }: Props) => {
  const [value, setValue] = useState<DateValue | null>(initialDate);

  const handleDateChange = (date: DateValue | null) => {
    setValue(date);
    onDateChange(date);
  };

  useEffect(() => {
    setValue(initialDate);
  }, [initialDate]);

  return (
    <div className="flex flex-col gap-4 w-48 md:w-56 border border-gray-100 rounded-xl">
      <DatePicker name="date" value={value} onChange={handleDateChange}>
        {/* <Label>Date</Label> */}
        <DateField.Group fullWidth className={`px-2`}>
          <DateField.Input>
            {(segment) => <DateField.Segment segment={segment} />}
          </DateField.Input>
          <DateField.Suffix>
            <DatePicker.Trigger>
              <DatePicker.TriggerIndicator />
            </DatePicker.Trigger>
          </DateField.Suffix>
        </DateField.Group>

        <DatePicker.Popover>
          <Calendar aria-label="Event date">
            <Calendar.Header>
              <Calendar.YearPickerTrigger>
                <Calendar.YearPickerTriggerHeading className="text-[10px] md:text-xs" />
                <Calendar.YearPickerTriggerIndicator className="text-[10px] md:text-xs" />
              </Calendar.YearPickerTrigger>
              <Calendar.NavButton slot="previous" />
              <Calendar.NavButton slot="next" />
            </Calendar.Header>
            <Calendar.Grid>
              <Calendar.GridHeader>
                {(day) => (
                  <Calendar.HeaderCell className="text-[10px] md:text-xs">
                    {day}
                  </Calendar.HeaderCell>
                )}
              </Calendar.GridHeader>
              <Calendar.GridBody>
                {(date) => (
                  <Calendar.Cell
                    className="text-[10px] md:text-xs"
                    date={date}
                  />
                )}
              </Calendar.GridBody>
            </Calendar.Grid>
            <Calendar.YearPickerGrid>
              <Calendar.YearPickerGridBody>
                {({ year }) => (
                  <Calendar.YearPickerCell
                    className="text-[10px] md:text-xs"
                    year={year}
                  />
                )}
              </Calendar.YearPickerGridBody>
            </Calendar.YearPickerGrid>
          </Calendar>
        </DatePicker.Popover>
      </DatePicker>
    </div>
  );
};

export default ReportDate;
