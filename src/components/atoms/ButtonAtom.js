import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Colors } from '../../theme/colors'
import { moderateScale } from '../../utils/responsive'
import TextAtom from './Text/TextAtom'

const ButtonAtom = ({ extraStyle,titleText }) => {
    return (
        <TouchableOpacity  style={[styles.btnContainer,extraStyle]}>
            <TextAtom title={titleText} preset='semiBoldBtn' style={{ color: Colors.white }} />
        </TouchableOpacity>
    )
}

export default ButtonAtom

const styles = StyleSheet.create({
    btnContainer: {
        backgroundColor: Colors.mainColor,
        width: moderateScale(327),
        height: moderateScale(56),
        justifyContent: "center",
        alignItems: 'center',
        borderRadius: 20
    }
})