import React from "react";
import { StyleSheet, View, StyleProp, ViewStyle } from "react-native";
import VerticalScrollLayout from "./VerticalScrollLayout";
import NavLogoAtom from "../../atoms/NavLogoAtom";

const PageLayout = (props: {
  isLogoHidden?: boolean;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}) => {
  return (
    <View style={[styles.container, props.style]}>
      <VerticalScrollLayout style={styles.innerContainer}>
        {!props.isLogoHidden && <NavLogoAtom />}
        {props.children}
      </VerticalScrollLayout>
    </View>
  );
};

export default PageLayout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
  },
  innerContainer: {},
});
