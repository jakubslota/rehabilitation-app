import { StyleSheet, View } from "react-native";
import { AssetsImageEnum, ColorEnum } from "../../enums";
import ImageAtom from "../atoms/ImageAtom";
import LabelAtom from "../atoms/LabelAtom";
import SecondaryLabelAtom from "../atoms/SecondaryLabelAtom";

/**
 * Frame 34
 */
const ExerciseInfoMolecule = (props: {
  imageSrc: AssetsImageEnum;
  label: string;
  exerciseDuration: number;
}) => {
  const durationString: string = `${props.exerciseDuration} sekund`;

  return (
    <View style={styles.container}>
      <ImageAtom src={props.imageSrc} style={[styles.imageContainer]} />
      <View style={styles.labelsContainer}>
        <LabelAtom style={styles.label} label={props.label} />
        <SecondaryLabelAtom label={durationString} />
      </View>
    </View>
  );
};

export default ExerciseInfoMolecule;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: ColorEnum.PRIMARY_BACKGROUND,
    elevation: 8,
    borderRadius: 16,
    margin: 10,
  },
  labelsContainer: {
    justifyContent: "center",
    alignItems: "flex-start",
    gap: 10,
    paddingHorizontal: 15,
  },
  label: {
    maxWidth: 250,
    fontSize: 16,
  },
  imageContainer: {
    height: 100,
    width: 100,
  },
});
