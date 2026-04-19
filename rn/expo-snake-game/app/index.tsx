import Game from "@/src/components/game";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function Index() {
  return (
    <GestureHandlerRootView>
      <Game />
    </GestureHandlerRootView>
  );
}
