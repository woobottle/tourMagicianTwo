import { useTheme } from "@/theme";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  LayoutChangeEvent,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import styled from "styled-components/native";

function easeOutExpo(x: number): number {
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

interface Props {
  selectedTab: number;
  selectTab: (index: number) => void;
}

const NavigationBar = ({ selectedTab, selectTab }: Props) => {
  const { fonts, backgrounds } = useTheme();
  const [dimensions, setDimensions] = useState({ height: 20, width: 100 });
  const buttonWidth = dimensions.width / 2;
  const tabPositionX = useRef(new Animated.Value(0)).current;

  const onTabbarLayout = (e: LayoutChangeEvent) => {
    setDimensions({
      width: e.nativeEvent.layout.width,
      height: e.nativeEvent.layout.height,
    });
  };

  useEffect(() => {
    Animated.timing(tabPositionX, {
      toValue: buttonWidth * selectedTab,
      duration: 300,
      easing: easeOutExpo,
      useNativeDriver: true,
    }).start();
  }, [selectedTab]);

  return (
    <View
      style={[
        {
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          borderRadius: 20,
          marginTop: 20,
          height: 46,
        },
        backgrounds.gray450,
      ]}
      onLayout={onTabbarLayout}
    >
      <WhiteAnimatedBackgroundView
        style={[
          {
            width: 170,
            borderRadius: 20,
            transform: [
              {
                translateX: tabPositionX,
              },
            ],
          },
          backgrounds.gray350,
        ]}
      />
      <TouchableOpacity
        onPress={() => selectTab(0)}
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={[fonts.size_16, fonts.white, fonts.semiBold]}>
          최근 검색
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => selectTab(1)}
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={[fonts.size_16, fonts.white, fonts.semiBold]}>저장됨</Text>
      </TouchableOpacity>
    </View>
  );
};

export default NavigationBar;

const WhiteAnimatedBackgroundView = styled(Animated.View)`
  height: 34px;
  width: 170px;
  position: absolute;
  top: 6px;
  left: 6px;
`;
