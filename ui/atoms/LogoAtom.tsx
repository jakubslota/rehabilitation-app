import {
  StyleSheet,
  View,
  Image,
  StyleProp,
  ViewStyle,
  ImageStyle,
} from "react-native";
import { AssetsImageEnum } from "../../enums";

/**
 * Only for displaying logo element
 * @param props
 * @returns
 */
const LogoAtom = (props: {
  outerStyle?: StyleProp<ViewStyle>;
  innerStyle?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
}) => {
  return (
    <View style={[styles.container, props.outerStyle]}>
      <View style={[styles.innerContainer, props.innerStyle]}>
        <Image
          style={[styles.image, props.imageStyle]}
          source={AssetsImageEnum.LOGO}
        />
      </View>
    </View>
  );
};

export default LogoAtom;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 320,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  innerContainer: {
    elevation: 16,
  },
  image: {
    width: 160,
    height: 160,
  },
});
