import { StyleSheet, View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { addDays } from "date-fns";
import { MONTH_STRINGS } from "../../constants";

const MonthSelectorAtom = (props: {
  date: Date;
  onDateChanged: (date: Date) => void;
}) => {
  const currentMonth: number = props.date.getMonth();
  const currentMonthString: string = MONTH_STRINGS[currentMonth];
  const currentYear: number = props.date.getFullYear();
  const monthString: string = `${currentMonthString} ${currentYear}`;

  function handleSetPreviousWeek(): void {
    const previousWeek: Date = addDays(props.date, -7);
    props.onDateChanged(previousWeek);
  }

  function handleSetNextWeek(): void {
    const nextWeek: Date = addDays(props.date, 7);
    props.onDateChanged(nextWeek);
  }

  return (
    <View style={styles.container}>
      <View style={styles.innerIconContainer}>
        <Pressable
          onPress={handleSetPreviousWeek}
          android_ripple={{ color: "#ccc" }}
        >
          <Ionicons size={32} name="chevron-back-circle-outline" />
        </Pressable>
      </View>
      <Text style={styles.label}>{monthString}</Text>
      <View style={styles.innerIconContainer}>
        <Pressable
          onPress={handleSetNextWeek}
          android_ripple={{ color: "#ccc" }}
        >
          <Ionicons size={32} name="chevron-forward-circle-outline" />
        </Pressable>
      </View>
    </View>
  );
};

export default MonthSelectorAtom;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    margin: 10,
  },
  innerIconContainer: {
    overflow: "hidden",
    borderRadius: 16,
  },
  label: {
    fontSize: 20,
  },
});
