import {Image} from 'expo-image';
import {StyleSheet, Button, Linking, Text, View, Pressable, ScrollView} from 'react-native';

import playlist from '@/assets/images/playlist.jpeg';
import nightmare from '@/assets/images/nightmare.jpg';

import {useSafeAreaInsets} from "react-native-safe-area-context";

import Spotify from '@/assets/icons/spotify.svg';
import Info from '@/assets/icons/info.svg';
import Add from '@/assets/icons/add-circle.svg';
import ArrowCircle from '@/assets/icons/arrow-circle.svg';
import More from '@/assets/icons/more.svg';
import Shuffle from '@/assets/icons/shuffle.svg';
import Play from '@/assets/icons/play.svg';
import {IconButton} from "@/components/IconButton";
import {PlaylistButton} from "@/components/PlaylistButton";
import {SongRow} from "@/components/SongRow/SongRow";

export default function HomeScreen() {
    const insets = useSafeAreaInsets();

    const handleRecommedationClick = async () => {
        await Linking.openURL("http://en.wikipedia.org")
    }

    const iconSize = 20;

    return (
        <ScrollView
            // automaticallyAdjustContentInsets
            contentInset={{ bottom: 120 }}
            style={{paddingTop: insets.top, ...stl.wrapper}}>
            <Image style={stl.playlist} source={playlist}/>
            <Text style={{...stl.artistInfo, ...stl.section}}>
                Hollywood Undead, Avenged Sevenfold, Metallica and more
            </Text>
            <View style={{...stl.info, ...stl.section}}>
                <View style={{...stl.infoBlock, ...stl.forYou}}>
                    <Spotify height={iconSize} width={iconSize}/>
                    <Text style={stl.forYouText}>Made for you</Text>
                </View>
                <View style={{...stl.infoBlock, ...stl.recommendation}}>
                    <Info style={stl.infoIcon} height={iconSize} width={iconSize}/>
                    <Text style={stl.recommendationText} onPress={handleRecommedationClick}>
                        About Recommendation
                    </Text>
                </View>
            </View>
            <Text style={{...stl.duration, ...stl.section}}>3h 48m</Text>
            <View style={{...stl.section, ...stl.playlistControls}}>
                <View style={stl.controls}>
                    <PlaylistButton/>
                    <IconButton styles={stl.playlistPressable}>
                        <Add style={stl.pressableIcon}/>
                    </IconButton>

                    <IconButton styles={stl.playlistPressable}>
                        <ArrowCircle style={stl.pressableIcon}/>
                    </IconButton>

                    <IconButton styles={stl.playlistPressable}>
                        <More style={stl.pressableIcon}/>
                    </IconButton>
                </View>

                <View style={stl.controls}>
                    <IconButton styles={{...stl.playlistPressable, ...stl.shuffle}}>
                        <Shuffle style={stl.pressableIcon}/>
                    </IconButton>
                    <IconButton styles={{...stl.playlistPressable, ...stl.play}}>
                        <Play style={stl.playIcon}/>
                    </IconButton>
                </View>
            </View>
            <View style={stl.songList}>
                <SongRow source={nightmare} />
                <SongRow source={nightmare} />
                <SongRow source={nightmare} />
                <SongRow source={nightmare} />
                <SongRow source={nightmare} />
                <SongRow source={nightmare} />
                <SongRow source={nightmare} />
                <SongRow source={nightmare} />
                <SongRow source={nightmare} />
                <SongRow source={nightmare} />
            </View>
        </ScrollView>
    );
}

// #046E6C
// #121212
const stl = StyleSheet.create({
    wrapper: {
        backgroundColor: "#121212",
        minHeight: "100%",
        paddingInline: 10,
    },
    section: {
        marginBlock: 10,
    },
    playlist: {
        width: "90%",
        aspectRatio: 1,
        marginInline: "auto"
    },
    artistInfo: {
        color: "#B7BDBE",
    },
    infoIcon: {
        color: "white",
    },
    infoBlock: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5
    },
    forYou: {
        flexDirection: "row",
        alignItems: "center",
    },
    forYouText: {
        opacity: 0.9,
        color: "#B7BDBE",
    },
    info: {
        flexDirection: "row",
        gap: 10
    },
    recommendation: {
        color: "white"
    },
    recommendationText: {
        color: "white",
        fontWeight: 600
    },
    duration: {
        color: "#B7BDBE"
    },
    playlistControls: {
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
        justifyContent: "space-between"
    },
    playlistPressable: {
        color: "red"
    },
    pressableIcon: {
        color: "#B7BDBE"
    },
    shuffle: {
        // marginBlockStart: "auto"
    },
    play: {
        backgroundColor: "#1CD760",
        width: 70,
        aspectRatio: 1,
        borderRadius: "50%",
        color: "red",
        alignItems: "center",
        justifyContent: "center",
    },
    controls: {
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
        height: 100,
        // backgroundColor: "blue"
    },
    playIcon: {
        color: "black",
        width: "50%",
        height: "50%",
        objectFit: "contain",
        // aspectRatio: 1
    },
    songList: {
        gap: 10
    }
});
