"use client";

import type { DateValue } from "@internationalized/date";

import { Calendar, DateField, DatePicker } from "@heroui/react";
import { useState } from "react";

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

  return (
    <div className="flex w-64 flex-col gap-4">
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
                <Calendar.YearPickerTriggerHeading />
                <Calendar.YearPickerTriggerIndicator />
              </Calendar.YearPickerTrigger>
              <Calendar.NavButton slot="previous" />
              <Calendar.NavButton slot="next" />
            </Calendar.Header>
            <Calendar.Grid>
              <Calendar.GridHeader>
                {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
              </Calendar.GridHeader>
              <Calendar.GridBody>
                {(date) => <Calendar.Cell date={date} />}
              </Calendar.GridBody>
            </Calendar.Grid>
            <Calendar.YearPickerGrid>
              <Calendar.YearPickerGridBody>
                {({ year }) => <Calendar.YearPickerCell year={year} />}
              </Calendar.YearPickerGridBody>
            </Calendar.YearPickerGrid>
          </Calendar>
        </DatePicker.Popover>
      </DatePicker>
    </div>
  );
};

export default ReportDate;
