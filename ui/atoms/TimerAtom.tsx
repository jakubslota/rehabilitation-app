import { StyleSheet, View, Text } from "react-native";

const TimerAtom = (props: { seconds: number }) => {
  const date: Date = new Date(props.seconds * 1000);
  const hours: number = date.getHours() - 1;
  const minutes: number = date.getMinutes();
  const seconds: number = date.getSeconds();

  const hoursString: string =
    hours > 0 ? (hours >= 10 ? `${hours}:` : `0${hours}:`) : "";
  const minutesString: string = minutes >= 10 ? String(minutes) : `0${minutes}`;
  const secondsString: string = seconds >= 10 ? String(seconds) : `0${seconds}`;

  const timeString: string = `${hoursString}${minutesString}:${secondsString}`;
  const showEmpty: boolean = !seconds;

  return (
    <View style={styles.container}>
      <Text style={styles.timeString}>{showEmpty ? "--:--" : timeString}</Text>
    </View>
  );
};

export default TimerAtom;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  timeString: {
    fontSize: 32,
  },
});
