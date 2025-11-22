import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { addDays, isEqual } from "date-fns";
import MonthSelectorAtom from "../atoms/MonthSelectorAtom";
import WeekDayAtom from "../atoms/WeekDayAtom";

const CalendarMolecule = (props: {
  startDate: Date;
  activeDate: Date;
  onStartDateChanged: (date: Date) => void;
  onSelectedDateChanged: (date: Date) => void;
}) => {
  const [days, setDays] = useState<Date[]>([props.startDate]);
  function getDaysInWeek(): Date[] {
    const days: Date[] = [props.startDate];

    for (let dayIndex: number = 1; dayIndex < 7; dayIndex++) {
      days.push(addDays(props.startDate, dayIndex));
    }

    return days;
  }

  function checkIsActive(date: Date): boolean {
    const activeAtZero: Date = new Date(props.activeDate.setHours(0, 0, 0, 0));
    const currentAtZero: Date = new Date(date.setHours(0, 0, 0, 0));

    return isEqual(activeAtZero, currentAtZero);
  }

  useEffect(() => {
    setDays(getDaysInWeek());
  }, [props.startDate]);

  return (
    <View style={styles.container}>
      <MonthSelectorAtom
        date={props.startDate}
        onDateChanged={props.onStartDateChanged}
      />
      <View style={styles.daysContainer}>
        {days.map((day: Date, index: number) => (
          <WeekDayAtom
            key={index}
            date={day}
            isActive={checkIsActive(day)}
            onPress={() => props.onSelectedDateChanged(day)}
          />
        ))}
      </View>
    </View>
  );
};

export default CalendarMolecule;

const styles = StyleSheet.create({
  container: {
    gap: 32,
    margin: 10,
  },
  daysContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
});
