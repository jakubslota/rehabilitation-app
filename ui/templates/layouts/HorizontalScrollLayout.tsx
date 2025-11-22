import { StyleSheet, ScrollView, ViewStyle, StyleProp } from "react-native";

const HorizontalScrollLayout = (props: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) => {
  return (
    <ScrollView style={[styles.container, props.style]} horizontal={true}>
      {props.children}
    </ScrollView>
  );
};

export default HorizontalScrollLayout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
