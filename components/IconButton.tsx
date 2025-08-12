import {Pressable, StyleSheet} from "react-native";

const IconButton = ({children, styles}: any) => {
    return (
        <Pressable style={{...stl.iconButton, ...styles}}>
            {children}
        </Pressable>
    )
}

const stl = StyleSheet.create({
    iconButton: {
        width: 30,
        aspectRatio: 1,
    }
})

export { IconButton }
