import {Pressable, StyleSheet} from "react-native";
import {Image} from "expo-image";
import playlist from "@/assets/images/playlist.jpeg";

const PlaylistButton = () => {
    return (
        <Pressable style={stl.playlistButton}>
            <Image source={playlist} style={stl.playlistButtonCover}/>
        </Pressable>
    )
}

const stl = StyleSheet.create({
    playlistButton: {
        overflow: "hidden",
        width: 50,
        height: 50,
        borderRadius: 5,
        outlineWidth: 3,
        outlineOffset: 2,
        outlineStyle: "solid",
        outlineColor: "#B7BDBE"
    },
    playlistButtonCover: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
    },
})

export {PlaylistButton}