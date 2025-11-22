import React from "react";
import { StyleSheet, ScrollView, ViewStyle, StyleProp } from "react-native";

const VerticalScrollLayout = (props: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) => {
  return (
    <ScrollView style={[styles.container, props.style]}>
      {props.children}
    </ScrollView>
  );
};

export default VerticalScrollLayout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
