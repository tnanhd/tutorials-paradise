import { StyleSheet } from "react-native";
import {
  Gesture,
  GestureDetector,
  PanGestureHandlerEventPayload,
} from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../styles/color";

export default function Game() {
  const handleGesture = (event: PanGestureHandlerEventPayload) => {
    const { translationX, translationY } = event;

    const movingHorizontal = Math.abs(translationX) > Math.abs(translationY);

    if (movingHorizontal) {
      if (translationX > 0) {
        console.log("right");
      } else if (translationX < 0) {
        console.log("left");
      }
    } else {
      if (translationY > 0) {
        console.log("down");
      } else if (translationY < 0) {
        console.log("up");
      }
    }
  };

  const panGesture = Gesture.Pan().onUpdate(handleGesture);

  return (
    <GestureDetector gesture={panGesture}>
      <SafeAreaView style={styles.container}></SafeAreaView>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
});
