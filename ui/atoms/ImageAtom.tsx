import { StyleSheet, View, Image, StyleProp, ImageStyle } from "react-native";
import { AssetsImageEnum } from "../../enums";

/**
 * Frame 26
 * Image
 * @param props
 * @returns
 */
const ImageAtom = (props: {
  src: AssetsImageEnum;
  style?: StyleProp<ImageStyle>;
  imageStyle?: StyleProp<ImageStyle>;
}) => {
  return (
    <View style={[styles.container, props.style]}>
      <Image style={[props.style, props.imageStyle]} source={props.src} />
    </View>
  );
};

export default ImageAtom;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: "hidden",
  },
});
