import { useTheme } from "@/theme";
import { Image, Text, TouchableOpacity, View } from "react-native";

import BookMarkedIcon from "@/theme/assets/icons/bookmarked.svg";
import UnBookMarkedIcon from "@/theme/assets/icons/unBookMarked.svg";
import FastImage from "react-native-fast-image";

interface Props {
  onPress?: (id: string) => void;
  item?: any;
}

const TourCard = ({ onPress, item }: Props) => {
  const { colors, gutters, fonts, backgrounds } = useTheme();

  return (
    <TouchableOpacity
      style={[
        backgrounds.white,
        gutters.marginBottom_16,
        {
          borderRadius: 20,
          overflow: "hidden",
        },
      ]}
      activeOpacity={0.8}
      onPress={() => onPress(item.id)}
    >
      <FastImage
        source={{
          uri: item.thumbnail,
          priority: FastImage.priority.normal,
        }}
        resizeMode="cover"
        style={{ width: "100%", height: 180 }}
      />
      <View style={{ marginTop: 16, paddingHorizontal: 20, paddingBottom: 20 }}>
        <View
          style={[
            {
              borderRadius: 10,
              marginBottom: 4,
              justifyContent: "space-between",
              display: "flex",
              flexDirection: "row",
            },
          ]}
        >
          <Text style={[fonts.size_24, fonts.gray550, fonts.bold]}>
            {item.location}
          </Text>
          {Boolean(item.isBookmarked) ? (
            <BookMarkedIcon />
          ) : (
            <UnBookMarkedIcon />
          )}
        </View>
        <View>
          <Text style={[fonts.size_12, fonts.gray500, fonts.medium]}>
            {item.duration} | {item.people} | {item.groupType} | {item.budget}
          </Text>
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 4,
            marginTop: 12,
            marginBottom: 14,
            alignItems: "center",
          }}
        >
          {item.keywords.map((el) => (
            <View
              style={{
                backgroundColor: colors.purple100,
                borderRadius: 4,
                paddingVertical: 2,
                paddingHorizontal: 6,
              }}
              key={el}
            >
              <Text style={[fonts.size_12, fonts.purple500, fonts.medium]}>
                {el}
              </Text>
            </View>
          ))}
        </View>
        <View>
          <Text style={[fonts.size_12, fonts.gray250, fonts.medium]}>
            {item.createdAt}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default TourCard;
