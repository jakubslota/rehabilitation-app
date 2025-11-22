import {
  StyleSheet,
  View,
  StyleProp,
  ImageStyle,
  ImageBackground,
} from "react-native";
import React from "react";
import { AssetsImageEnum } from "../../enums";

const ImageBackgroundAtom = (props: {
  src: AssetsImageEnum;
  style?: StyleProp<ImageStyle>;
  children?: React.ReactNode;
}) => {
  return (
    <View style={[styles.container, props.style]}>
      <ImageBackground style={props.style} source={props.src}>
        {props.children}
      </ImageBackground>
    </View>
  );
};

export default ImageBackgroundAtom;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: "hidden",
  },
});
