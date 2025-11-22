import { View, StyleSheet } from "react-native";
import PageLayout from "../ui/templates/layouts/PageLayout";
import CalendarMolecule from "../ui/molecules/CalendarMolecule";
import DailyWorkoutStatusOrganism from "../ui/organisms/DailyWorkoutStatusOrganism";
import useProgress from "../hooks/useProgress";

const ProgressPage = () => {
  const {
    selectedDay,
    setSelectedDay,
    setStartDay,
    startDay,
    exercisesCount,
    minutesCount,
  } = useProgress();

  return (
    <PageLayout>
      <View style={styles.container}>
        <CalendarMolecule
          activeDate={selectedDay}
          startDate={startDay}
          onSelectedDateChanged={setSelectedDay}
          onStartDateChanged={setStartDay}
        />
        <DailyWorkoutStatusOrganism
          exercises={exercisesCount}
          minutes={minutesCount > 0 ? minutesCount / 60 : 0}
        />
      </View>
    </PageLayout>
  );
};

export default ProgressPage;

const styles = StyleSheet.create({
  container: {
    gap: 50,
    flex: 1,
  },
});
