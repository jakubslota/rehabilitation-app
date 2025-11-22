import { StyleSheet, View, Text, Pressable } from "react-native";
import { WEEK_DAYS } from "../../constants";
import { ColorEnum } from "../../enums";

const WeekDayAtom = (props: {
  date: Date;
  isActive?: boolean;
  onPress: () => void;
}) => {
  const weekDay: number = props.date.getDay();
  const weekDayString: string = WEEK_DAYS[weekDay];
  const firstLetter: string = weekDayString[0];
  const day: number = props.date.getDate();

  return (
    <Pressable style={styles.container} onPress={props.onPress}>
      <View style={[styles.innerContainer, props.isActive && styles.active]}>
        <Text style={[styles.label, props.isActive && styles.active]}>
          {firstLetter}
        </Text>
        <Text style={[styles.label, props.isActive && styles.active]}>
          {day}
        </Text>
      </View>
    </Pressable>
  );
};

export default WeekDayAtom;

const styles = StyleSheet.create({
  container: {
    width: 40,
    height: 80,
  },
  innerContainer: {
    flex: 1,
    gap: 8,
    justifyContent: "center",
    borderRadius: 30,
    alignItems: "center",
    backgroundColor: ColorEnum.SECONDARY_BACKGROUND,
  },
  active: {
    backgroundColor: ColorEnum.ACCENT,
    color: ColorEnum.ACCENT_TEXT,
    elevation: 8,
    shadowColor: ColorEnum.ACCENT,
  },
  label: {
    fontSize: 20,
  },
});
