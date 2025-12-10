import { useTheme } from "@/theme";
import { useNavigation } from "@react-navigation/native";
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import ExitIcon from "@/theme/assets/icons/exit.svg";
import Before from "@/theme/assets/icons/before.svg";
import After from "@/theme/assets/icons/after.svg";
import BookMark from "@/theme/assets/icons/bookMark.svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ImageVariant } from "@/components/atoms";

const TourItem = () => {
  const { gutters, fonts, backgrounds } = useTheme();

  return (
    <View
      style={[
        gutters.marginRight_16,
        backgrounds.white,
        {
          width: 300,
          borderRadius: 20,
          overflow: "hidden",
        },
      ]}
    >
      <View style={[gutters.padding_16]}>
        <Text style={[fonts.size_16, fonts.gray550, { marginBottom: 2 }]}>
          마리나 베이 샌즈
        </Text>
        <Text style={[fonts.size_12, fonts.gray550]}>관광지</Text>
      </View>
      <ImageVariant
        source={require("@/theme/assets/images/tourImage.png")}
        style={{ width: "100%", height: 180 }}
      />
    </View>
  );
};

const Result = () => {
  const navigation = useNavigation();
  const touchBack = () => {
    navigation.goBack();
  };
  const { colors, gutters, fonts, backgrounds } = useTheme();
  const { top } = useSafeAreaInsets();

  return (
    <View
      style={[
        {
          flex: 1,
        },
        backgrounds.gray500,
      ]}
    >
      <ImageBackground
        source={require("@/theme/assets/images/tourImage.png")}
        style={{
          width: "100%",
          height: 200,
          overflow: "hidden",
          position: "absolute",
          top: 0,
          zIndex: -1,
        }}
      />
      <ScrollView
        style={{
          flex: 1,
          paddingTop: top,
        }}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          onPress={touchBack}
          style={[
            {
              position: "absolute",
              right: 0,
              justifyContent: "flex-end",
              display: "flex",
              flexDirection: "row",
              zIndex: 1,
            },
            gutters.marginRight_16,
          ]}
        >
          <ExitIcon />
        </TouchableOpacity>

        <View
          style={{
            justifyContent: "space-between",
          }}
        >
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              display: "flex",
              marginTop: 150 - top,
              marginBottom: 14,
            }}
          >
            <Text style={[fonts.size_24, fonts.white]}>싱가폴 여행 플랜을</Text>
            <Text style={[fonts.size_24, fonts.white]}>
              아래와 같이 짜보았어요
            </Text>
          </View>
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <View>
            <Text style={[fonts.size_16, fonts.white]}>
              3박 4일 | 2명 | 커플 | 250만원
            </Text>
          </View>
        </View>
        <View>
          <View
            style={{
              flexDirection: "row",
              gap: 4,
              marginTop: 12,
              marginBottom: 32,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {[
              "맛집",
              "쇼핑",
              "역사적인 곳",
              "맛집",
              "쇼핑",
              "역사적인 곳",
              "맛집",
              "쇼핑",
            ].map((el) => (
              <View
                style={{
                  backgroundColor: colors.purple100,
                  borderRadius: 4,
                  paddingVertical: 2,
                  paddingHorizontal: 6,
                  height: 21,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={[fonts.size_12, fonts.purple500]}>{el}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={[gutters.marginBottom_32, gutters.paddingHorizontal_16]}>
          <View
            style={[
              {
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 13,
                padding: 16,
                borderRadius: 20,
                marginBottom: 8,
              },
              backgrounds.gray400,
            ]}
          >
            <Text style={[fonts.size_16, fonts.white]}>숙소</Text>
            <Text style={[fonts.size_16, fonts.white]}>
              중저가 호텔 추천 1박 10~20만원
            </Text>
          </View>

          <View
            style={[
              {
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 13,
                padding: 16,
                borderRadius: 20,
              },
              backgrounds.gray400,
            ]}
          >
            <Text style={[fonts.size_16, fonts.white]}>교통</Text>
            <Text style={[fonts.size_16, fonts.white]}>50만원-100만원</Text>
          </View>
        </View>
        <View
          style={[
            gutters.marginBottom_16,
            backgrounds.gray450,
            {
              height: 1,
            },
          ]}
        />
        <View style={[gutters.marginBottom_16, gutters.marginLeft_16]}>
          <View
            style={[
              {
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              },
            ]}
          >
            <View
              style={[
                {
                  display: "flex",
                  flexDirection: "row",
                  gap: 40,
                  borderRadius: 20,
                  padding: 14,
                  alignItems: "center",
                },
                backgrounds.gray450,
                gutters.marginBottom_24,
              ]}
            >
              <Before />
              <Text style={[fonts.size_16, fonts.white]}>1일차</Text>
              <After />
            </View>
          </View>
          <View style={[gutters.marginBottom_32]}>
            <View style={[gutters.marginBottom_12]}>
              <Text style={[fonts.size_16, fonts.white]}>오전</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <TourItem />
              <TourItem />
            </ScrollView>
          </View>
          <View style={[gutters.marginBottom_32]}>
            <View style={[gutters.marginBottom_12]}>
              <Text style={[fonts.size_16, fonts.white]}>이동</Text>
            </View>
            <View
              style={[
                {
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 16,
                  borderRadius: 20,
                  marginBottom: 8,
                },
                backgrounds.gray400,
              ]}
            >
              <Text style={[fonts.size_12, fonts.white]}>
                중저가 호텔 추천 1박 10~20만원
              </Text>
            </View>
          </View>
          <View style={[gutters.marginBottom_32]}>
            <View style={[gutters.marginBottom_12]}>
              <Text style={[fonts.size_16, fonts.white]}>점심</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <TourItem />
              <TourItem />
            </ScrollView>
          </View>
          <View style={[gutters.marginBottom_32]}>
            <View style={[gutters.marginBottom_12]}>
              <Text style={[fonts.size_16, fonts.white]}>이동</Text>
            </View>
            <View
              style={[
                {
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 16,
                  borderRadius: 20,
                  marginBottom: 8,
                },
                backgrounds.gray400,
              ]}
            >
              <Text style={[fonts.size_12, fonts.white]}>
                중저가 호텔 추천 1박 10~20만원
              </Text>
            </View>
          </View>
          <View>
            <View style={[gutters.marginBottom_12]}>
              <Text style={[fonts.size_16, fonts.white]}>저녁</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <TourItem />
              <TourItem />
            </ScrollView>
          </View>
        </View>

        <TouchableOpacity
          onPress={touchBack}
          style={[
            {
              right: 0,
              justifyContent: "flex-end",
              display: "flex",
              flexDirection: "row",
              zIndex: 1,
            },
            gutters.marginRight_16,
          ]}
        >
          <BookMark />
        </TouchableOpacity>

        <View
          style={{
            height: 100,
          }}
        />
      </ScrollView>
    </View>
  );
};

export default Result;
