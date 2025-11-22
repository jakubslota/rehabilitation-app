import { StyleSheet, View, Image } from "react-native";
import { AssetsImageEnum } from "../../enums";

/**
 *
 * @param props
 * @returns
 */
const NavLogoAtom = () => {
  return (
    <View style={styles.container}>
      <Image style={styles.image} source={AssetsImageEnum.NAV_LOGO} />
    </View>
  );
};

export default NavLogoAtom;

const styles = StyleSheet.create({
  container: {
    width: 80,
    height: 30,
    margin: 10,
  },
  image: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
});
