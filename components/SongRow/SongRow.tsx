import {Modal, Pressable, StyleSheet, Text, View} from "react-native";
import {Image} from "expo-image";

import Check from '@/assets/icons/check-small.svg';
import More from '@/assets/icons/more.svg';

import {SongRowProps} from "./SongRow.type";
import {useState} from "react";

const SongRow = ({source}: SongRowProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <View style={stl.row}>
            <Image style={stl.cover} source={source}/>
            <View style={stl.info}>
                <Text style={stl.songName}>Song Name</Text>
                <Text style={stl.artist}>Artist</Text>
            </View>
            <Pressable style={stl.like}>
                <Check/>
            </Pressable>
            <Pressable style={stl.more} onPress={() => setIsOpen(prevState => !prevState)}>
                <More style={stl.moreIcon}/>
            </Pressable>
            <Modal visible={isOpen} animationType="slide" transparent>
                <View style={stl.modalContent}>
                    <Text>Hello</Text>
                </View>
            </Modal>
        </View>
    )
}

const stl = StyleSheet.create({
    row: {
        height: 50,
        gap: 10,
        flexDirection: "row"
    },
    info: {
        justifyContent: "center",
        gap: 5,
        flex: 9,
        // marginRight: "auto",
        // backgroundColor: "purple"
    },
    cover: {
        height: "100%",
        aspectRatio: 1,
    },
    songName: {
        fontSize: 18,
        color: "white"
    },
    artist: {
        color: "#B3B3B3"
    },
    like: {
        aspectRatio: 1,
        backgroundColor: "#1CD760",
        height: "50%",
        borderRadius: "50%",
        padding: 5,
        marginLeft: "auto",
        alignSelf: "center",
        // opacity: 0,
        // display: "none"
    },
    more: {
        width: 20,
    },
    moreIcon: {
        color: "#B3B3B3"
    },
    modalContent: {
        height: "50%",
        width: "100%",
        position: "absolute",
        bottom: 0,
        backgroundColor: "blue"
    }
})

export {SongRow}