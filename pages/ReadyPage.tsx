import { useNavigation, useRoute } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";
import { useEffect, useState } from "react";
import SuccessLabelAtom from "../ui/atoms/SuccessLabelAtom";
import SpinnerAtom from "../ui/atoms/SpinnerAtom";
import SecondaryButtonAtom from "../ui/atoms/SecondaryButtonAtom";
import { PageEnum } from "../enums";
import { CategoryType, ExerciseType } from "../types";

let TIMER: any;

const ReadyPage = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const category: CategoryType = route.params["category"];
  const exercises: ExerciseType[] = route.params["exercises"];
  const [timeLeft, setTimeLeft] = useState(10);

  function handleOnSkipClicked(): void {
    clearInterval(TIMER);
    navigateToGoPage();
  }

  function navigateToGoPage(): void {
    navigation.navigate(PageEnum.EXERCISES_GO, {
      category,
      exercises,
    });
  }

  useEffect(() => {
    TIMER = setInterval(() => {
      setTimeLeft((prev: number) => {
        if (prev <= 0) {
          navigateToGoPage();
          clearInterval(TIMER);

          return prev;
        }

        return prev - 1;
      });
    }, 1000);

    return () => {
      if (TIMER) {
        clearInterval(TIMER);
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      <SuccessLabelAtom label="Przygotuj się!" />
      <SpinnerAtom
        maxValue={10}
        value={timeLeft}
        innerText={String(timeLeft)}
      />
      <SecondaryButtonAtom label="Pomiń" onPress={handleOnSkipClicked} />
    </View>
  );
};

export default ReadyPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
