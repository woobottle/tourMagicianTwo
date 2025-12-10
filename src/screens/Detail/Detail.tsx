import { useTheme } from "@/theme";
import { useNavigation } from "@react-navigation/native";
import {
  Animated,
  Dimensions,
  Easing,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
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
import UnBookmark from "@/theme/assets/icons/unBookmark.svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ImageVariant } from "@/components/atoms";
import { ApplicationScreenProps } from "@/types/navigation";
import api from "../../../api";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRef, useState } from "react";
import FastImage from "react-native-fast-image";

const bookMarkApi = async (id: any) => {
  const response = await api.post(
    `/bookmark/${id}`,
    {},
    {
      headers: {
        "user-email": "example22222@naver.com",
      },
    }
  );
  return response;
};

const getDetailContentApi = async (id: string) => {
  const response = await api.get(`/travel-plan/${id}`, {
    headers: {
      "user-email": "example22222@naver.com",
    },
  });
  return response;
};

interface TourItemProps {
  title: string;
  category: string;
  type: string; // "COMPLEX" | "TEXT";
  imgUrl: string;
}

const TourItem = ({ title, category, type, imgUrl }: TourItemProps) => {
  const { gutters, fonts, backgrounds } = useTheme();

  if (type === "TEXT") {
    return (
      <View
        style={[
          {
            display: "flex",
            padding: 16,
            borderRadius: 20,
            marginRight: 10,
            justifyContent: "center",
            alignItems: "flex-start",
            minWidth: Dimensions.get("window").width - 32,
          },
          backgrounds.gray400,
        ]}
      >
        <Text style={[fonts.size_16, fonts.white, fonts.semiBold]}>
          {title}
        </Text>
      </View>
    );
  }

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
        <Text
          style={[
            fonts.size_16,
            fonts.gray550,
            fonts.bold,
            { marginBottom: 2 },
          ]}
        >
          {title}
        </Text>
        <Text style={[fonts.size_12, fonts.gray550, fonts.semiBold]}>
          {category}
        </Text>
      </View>
      <FastImage
        source={{
          uri: imgUrl,
          priority: FastImage.priority.normal,
        }}
        resizeMode="cover"
        style={{ width: "100%", height: 180 }}
      />
    </View>
  );
};

const Detail = ({ navigation, route }: ApplicationScreenProps) => {
  const touchBack = () => {
    navigation.goBack();
  };
  const { colors, gutters, fonts, backgrounds } = useTheme();
  const { top } = useSafeAreaInsets();
  const id = route?.params?.id;
  const { data: detailData } = useQuery({
    queryKey: ["searchHistory", true],
    queryFn: () => {
      return getDetailContentApi(id);
    },
    select: (data) => {
      return data.data;
    },
  });

  const { mutate } = useMutation({
    mutationFn: (id) => bookMarkApi(id),
    onError: (data) => {
      console.log(data);
    },
  });

  const [index, setIndex] = useState(0);

  const scroll = useRef(new Animated.Value(0)).current;

  const handleOnScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { y } = event.nativeEvent.contentOffset;
    scroll.setValue(y);
  };

  return (
    <View
      style={[
        {
          flex: 1,
        },
        backgrounds.gray500,
      ]}
    >
      <ScrollView
        overScrollMode="never"
        style={{
          flex: 1,
          paddingTop: top,
        }}
        contentContainerStyle={{
          flexGrow: 1,
          minHeight: "100%",
        }}
        onScroll={handleOnScroll}
        showsVerticalScrollIndicator={false}
      >
        <ImageBackground
          source={{
            uri: detailData?.thumbnail,
          }}
          style={{
            width: "100%",
            height: 200,
            overflow: "hidden",
            position: "absolute",
            top: -top,
            zIndex: -1,
          }}
        ></ImageBackground>
        <TouchableOpacity
          onPress={touchBack}
          style={[
            {
              position: "absolute",
              top: 0,
              right: 0,
              justifyContent: "flex-end",
              display: "flex",
              flexDirection: "row",
              zIndex: 101,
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
            <Text
              style={[
                fonts.size_24,
                fonts.white,
                fonts.bold,
                {
                  textAlign: "center",
                },
              ]}
            >
              {detailData?.title}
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
            <Text
              style={[
                fonts.white,
                fonts.medium,
                {
                  fontSize: 13,
                },
              ]}
            >
              {`${detailData?.userInput?.duration} | ${detailData?.userInput?.people} | ${detailData?.userInput?.groupType} | ${detailData?.userInput?.budget}`}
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
            {detailData?.userInput?.keywords?.map((el) => (
              <View
                style={{
                  backgroundColor: colors.gray400,
                  borderRadius: 4,
                  paddingVertical: 2,
                  paddingHorizontal: 6,
                  height: 21,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={[fonts.size_12, fonts.purple500, fonts.semiBold]}>
                  {el}
                </Text>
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
            <Text style={[fonts.size_16, fonts.gray50, fonts.semiBold]}>
              숙소
            </Text>
            <View
              style={[
                {
                  justifyContent: "center",
                  alignItems: "center",
                  display: "flex",
                  flexDirection: "row",
                  gap: 8,
                },
              ]}
            >
              <Text style={[fonts.size_16, fonts.white, fonts.semiBold]}>
                {detailData?.budget?.accommodationMain}
              </Text>
              <Text style={[fonts.size_12, fonts.gray200, fonts.medium]}>
                {detailData?.budget?.accommodationSub}
              </Text>
            </View>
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
            <Text style={[fonts.size_16, fonts.gray50, fonts.semiBold]}>
              교통
            </Text>
            <Text style={[fonts.size_16, fonts.white, fonts.semiBold]}>
              {detailData?.budget?.transportation}
            </Text>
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
              <TouchableOpacity
                onPress={() => {
                  if (index === 0) {
                    return;
                  }
                  setIndex(index - 1);
                }}
              >
                <Before />
              </TouchableOpacity>
              <Text style={[fonts.size_16, fonts.white]}>{index + 1}일차</Text>
              <TouchableOpacity
                onPress={() => {
                  if (index === detailData?.travelPlan.length - 1) {
                    return;
                  }
                  setIndex(index + 1);
                }}
              >
                <After />
              </TouchableOpacity>
            </View>
          </View>
          {detailData?.travelPlan
            ?.find((el) => el.day === index + 1)
            .schedule.map((el, _index) => (
              <View>
                <View style={[gutters.marginBottom_32]}>
                  <View
                    style={[
                      gutters.marginBottom_12,
                      backgrounds.purple500,
                      {
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 40,
                        height: 24,
                        borderRadius: 20,
                      },
                    ]}
                  >
                    <Text style={[fonts.size_12, fonts.white, fonts.semiBold]}>
                      {el.title}
                    </Text>
                  </View>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      gap: 16,
                    }}
                  >
                    {el.activities.map((el) => (
                      <TourItem
                        title={el.title}
                        category={el.category}
                        type={el.type}
                        imgUrl={el.imgUrl}
                      />
                    ))}
                  </ScrollView>
                </View>
              </View>
            ))}
        </View>

        <TouchableOpacity
          onPress={() => {
            mutate(id);
          }}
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
          {!detailData?.isBookmarked ? <BookMark /> : <UnBookmark />}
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

export default Detail;
