import { Pressable, StyleSheet, View } from "react-native";
import { AssetsImageEnum } from "../../enums";
import LabelAtom from "../atoms/LabelAtom";
import ImageBackgroundAtom from "../atoms/ImageBackgroundAtom";
import SecondaryLabelAtom from "../atoms/SecondaryLabelAtom";
import IconButtonAtom from "../atoms/IconButtonAtom";

const CategoryImageMolecule = (props: {
  imageSrc: AssetsImageEnum;
  name: string;
  exercisesCount: number;
  isFinished?: boolean;
  isFav?: boolean;
  onFavClicked?: () => void;
  onPress: () => void;
}) => {
  const favIcon: string = props.isFav ? "heart" : "heart-outline";
  const finishedIcon: string = props.isFinished
    ? "bookmark"
    : "bookmark-outline";

  return (
    <Pressable
      style={styles.container}
      android_ripple={{ color: "#ccc", foreground: true }}
      onPress={props.onPress}
    >
      <ImageBackgroundAtom
        src={props.imageSrc}
        style={{ width: "100%", height: 150 }}
      >
        <View style={styles.innerContainer}>
          <View>
            <LabelAtom label={props.name} style={styles.label} />
          </View>
          <View style={styles.bottomContainer}>
            <SecondaryLabelAtom
              label={`${props.exercisesCount ?? "-"} ćwiczeń`}
              style={styles.exercisesCountLabel}
            />
            <View style={styles.actionsContainer}>
              <IconButtonAtom
                name={favIcon}
                style={styles.actionIcon}
                onPress={props.onFavClicked}
              />
              <IconButtonAtom name={finishedIcon} />
            </View>
          </View>
        </View>
      </ImageBackgroundAtom>
    </Pressable>
  );
};

export default CategoryImageMolecule;

const styles = StyleSheet.create({
  container: {
    margin: 10,
    elevation: 20,
  },
  innerContainer: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 16,
  },
  label: {
    color: "white",
  },
  bottomContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  exercisesCountLabel: {
    color: "white",
  },
  actionsContainer: {
    flexDirection: "row",
  },
  actionIcon: {
    marginHorizontal: 10,
  },
});
