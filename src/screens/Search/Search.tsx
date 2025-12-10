import { useTheme } from "@/theme";
import { ApplicationScreenProps } from "@/types/navigation";
import { useNavigation } from "@react-navigation/native";
import ExitIcon from "@/theme/assets/icons/exit.svg";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  LayoutAnimation,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import api from "../../../api";

const customLayoutAnimation = {
  duration: 200,
  create: {
    type: LayoutAnimation.Types.easeInEaseOut,
    property: LayoutAnimation.Properties.opacity,
  },
  update: {
    type: LayoutAnimation.Types.easeInEaseOut,
  },
};

const searchTourPlan = async (body: any) => {
  const response = await api.post(
    "/travel-plan",
    {
      ...body,
    },
    {
      headers: {
        "content-type": "application/json",
        "user-email": "example22222@naver.com",
      },
    }
  );
  return response;
};

const Search = ({ navigation }: ApplicationScreenProps) => {
  const opacityValue = useRef(new Animated.Value(0)).current;
  const [step, setStep] = useState(0);

  const test = () => {
    LayoutAnimation.configureNext(customLayoutAnimation);
    Animated.timing(opacityValue, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
    setStep(1);
  };

  const { mutate } = useMutation({
    mutationFn: searchTourPlan,
    onMutate: (variables) => {
      test();
    },
    onError: (data) => {
      console.log(data);
    },
  });

  const touchBack = () => {
    navigation.goBack();
  };

  const [form, setForm] = useState({
    location: "",
    duration: 0,
    people: 0,
    groupType: "",
    budget: "",
    keywords: [] as string[],
  });

  const isDisabled = () => {
    return (
      form.location === "" ||
      form.duration === 0 ||
      form.people === 0 ||
      form.groupType === "" ||
      form.budget === "" ||
      form.keywords.length === 0
    );
  };

  const onSubmit = async () => {
    mutate(form, {
      onError: (data) => {
        console.log(data);
      },
      onSuccess: (data) => {
        navigation.replace("Detail", { id: data.data.id });
      },
    });
  };

  const { colors, gutters, fonts, components, backgrounds } = useTheme();

  const handleChange = (key: string, value: string | number) => {
    setForm({
      ...form,
      [key]: value,
    });
  };

  return (
    <SafeAreaView
      style={[
        {
          flex: 1,
        },
        backgrounds.gray500,
      ]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{
          flex: 1,
          padding: 16,
          paddingRight: 0,
          opacity: 1,
        }}
      >
        <View
          style={[
            {
              justifyContent: "flex-end",
              display: "flex",
              flexDirection: "row",
            },
            gutters.marginRight_16,
          ]}
        >
          <TouchableOpacity
            testID="change-language-button"
            style={[gutters.marginBottom_16]}
            onPress={touchBack}
          >
            <ExitIcon />
          </TouchableOpacity>
        </View>
        <View style={[gutters.marginBottom_24, gutters.marginRight_16]}>
          <Text style={[fonts.size_16, fonts.white, gutters.marginBottom_12]}>
            어디를 가세요?
          </Text>
          <View>
            <TextInput
              style={[
                backgrounds.gray550,
                {
                  borderRadius: 20,
                  padding: 16,
                  color: colors.white,
                },
              ]}
              onChangeText={(el) => {
                handleChange("location", el);
              }}
              value={form.location}
              placeholder="나라 및 도시를 입력해 주세요."
              placeholderTextColor={colors.gray150}
            />
          </View>
        </View>
        <View style={[gutters.marginBottom_24]}>
          <Text style={[fonts.size_16, fonts.white, gutters.marginBottom_12]}>
            몇박 예정이세요?
          </Text>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                gap: 7,
              }}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((el) => (
                <TouchableOpacity
                  testID="change-language-button"
                  style={[
                    components.buttonCircle,
                    gutters.marginBottom_16,
                    {
                      backgroundColor:
                        form.duration === el
                          ? colors.purple500
                          : colors.gray400,
                    },
                  ]}
                  onPress={() => handleChange("duration", el)}
                  key={el}
                >
                  <Text
                    style={[
                      fonts.size_16,
                      fonts.gray250,
                      fonts.medium,
                      {
                        color:
                          form.duration === el ? colors.white : colors.gray250,
                      },
                    ]}
                  >
                    {el}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
        <View style={[gutters.marginBottom_24]}>
          <Text style={[fonts.size_16, fonts.white, gutters.marginBottom_12]}>
            몇명이서 가세요?
          </Text>
          <ScrollView horizontal={true}>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                gap: 7,
              }}
            >
              {[1, 2, 3, 4, 5, 6].map((el) => (
                <TouchableOpacity
                  testID="change-language-button"
                  style={[
                    components.buttonCircle,
                    gutters.marginBottom_16,
                    {
                      backgroundColor:
                        form.people === el ? colors.purple500 : colors.gray400,
                    },
                  ]}
                  onPress={() => handleChange("people", el)}
                  key={el}
                >
                  <Text
                    style={[
                      fonts.size_16,
                      fonts.gray250,
                      fonts.medium,
                      {
                        color:
                          form.people === el ? colors.white : colors.gray250,
                      },
                    ]}
                  >
                    {el}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
        <View style={[gutters.marginBottom_24]}>
          <Text style={[fonts.size_16, fonts.white, gutters.marginBottom_12]}>
            누구랑 가세요?
          </Text>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
              }}
            >
              {["입력안함", "혼자", "가족", "친구", "연인"].map((el) => (
                <TouchableOpacity
                  testID="change-language-button"
                  style={[
                    gutters.marginBottom_12,
                    backgrounds.gray400,
                    {
                      paddingVertical: 12,
                      paddingHorizontal: 20,
                      borderRadius: 20,
                      marginRight: 8,
                    },
                    {
                      backgroundColor:
                        form.groupType === el
                          ? colors.purple500
                          : colors.gray400,
                    },
                  ]}
                  onPress={() => handleChange("groupType", el)}
                  key={el}
                >
                  <Text
                    style={[
                      fonts.size_16,
                      fonts.gray150,
                      fonts.medium,
                      {
                        color:
                          form.groupType === el ? colors.white : colors.gray250,
                      },
                    ]}
                  >
                    {el}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
        <View style={[gutters.marginBottom_32, gutters.marginRight_16]}>
          <Text style={[fonts.size_16, fonts.white, gutters.marginBottom_12]}>
            여행 예산은 어떻게 돼요?
          </Text>
          <TextInput
            style={[
              backgrounds.gray550,
              {
                borderRadius: 20,
                padding: 16,
                color: colors.white,
              },
            ]}
            onChangeText={(el) => {
              handleChange("budget", el);
            }}
            value={form.budget.toString()}
            placeholder="만원 단위로 입력해 주세요."
            placeholderTextColor={colors.gray150}
          />
        </View>
        <View style={[gutters.marginBottom_32]}>
          <Text style={[fonts.size_16, fonts.white, gutters.marginBottom_12]}>
            여행의 키워드는 뭐에요?
          </Text>
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              overflow: "visible",
              flexWrap: "wrap",
            }}
          >
            {[
              "입력안함",
              "맛집",
              "쇼핑",
              "핫플",
              "인스타그램 사진",
              "아이와 함께",
              "반려동물과 함께",
              "전시",
              "액티비티",
              "가성비",
              "데이트",
              "기념일",
              "로컬들이 많이 가는",
              "호화여행",
            ].map((el) => (
              <TouchableOpacity
                testID="change-language-button"
                style={[
                  gutters.marginBottom_12,
                  backgrounds.gray400,
                  {
                    paddingVertical: 12,
                    paddingHorizontal: 20,
                    borderRadius: 20,
                    marginRight: 8,
                  },
                  {
                    backgroundColor: form.keywords.includes(el)
                      ? colors.purple500
                      : colors.gray400,
                  },
                ]}
                onPress={() => {
                  if (form.keywords.includes(el)) {
                    handleChange(
                      "keywords",
                      form.keywords.filter((keyword) => keyword !== el)
                    );
                  } else {
                    handleChange("keywords", [...form.keywords, el]);
                  }
                }}
                key={el}
              >
                <Text
                  style={[
                    fonts.size_16,
                    fonts.gray150,
                    fonts.medium,
                    {
                      color: form.keywords.includes(el)
                        ? colors.white
                        : colors.gray250,
                    },
                  ]}
                >
                  {el}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={[gutters.marginBottom_24, gutters.marginRight_16]}>
          <TouchableOpacity
            testID="change-language-button"
            style={[
              components.largeButton,
              gutters.marginBottom_16,
              !isDisabled() ? backgrounds.purple500 : backgrounds.gray300,
            ]}
            disabled={isDisabled()}
            onPress={onSubmit}
          >
            <Text style={[fonts.size_16, fonts.white, fonts.semiBold]}>
              여행 계획 보기
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {step === 1 && (
        <Animated.View
          style={{
            display: step === 1 ? "flex" : "flex",
            opacity: opacityValue,
            position: "absolute",
            zIndex: 10,
            top: 0,
            left: 0,
            height: Dimensions.get("window").height,
            width: Dimensions.get("window").width,
            justifyContent: "center",
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        >
          <ActivityIndicator size="large" color="#00ff00" />
        </Animated.View>
      )}
    </SafeAreaView>
  );
};

export default Search;
