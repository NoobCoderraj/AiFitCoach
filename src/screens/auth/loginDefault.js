import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Container from '../../components/atoms/Container'
import { Metrics } from '../../theme/theme'
import { Colors } from '../../theme/colors'
import TextAtom from '../../components/atoms/Text/TextAtom'
import ButtonAtom from '../../components/atoms/ButtonAtom'
import { moderateScale } from '../../utils/responsive'
const loginDefault = () => {
    return (
        <Container scrollViewEnabled={false}>
            <Image source={require('../../assets/images/login_bg.jpg')} resizeMode='cover' style={{ width: "100%", height: '100%', position: 'absolute' }} />
            <View style={{ flex: 1, justifyContent: 'space-between' }}>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                        <Image source={require('../../assets/images/mainLogo.png')}
                            style={{ height: Metrics.height80, width: Metrics.width80, }} />
                    </View>
                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                        <TextAtom title={"FITAI"} preset='extraBold30Text' style={{ color: Colors.white }} />
                        <TextAtom title={"COACH"} preset='extraBold30Text' style={{ color: Colors.mainColor }} />
                        <TextAtom title={`Your personalized AI trainer for`} preset='regularTitle17' style={{ color: Colors.lightGray }} />
                        <TextAtom title={`workouts, nutrition, and`} preset='regularTitle17' style={{ color: Colors.lightGray }} />
                        <TextAtom title={`unstoppable progress.`} preset='regularTitle17' style={{ color: Colors.lightGray }} />
                    </View>
                </View>
            </View>

            <View style={{ alignItems: 'center', bottom: moderateScale(100) }}>
                <ButtonAtom titleText={"Get Started"} />
                <ButtonAtom titleText={"Log In"} extraStyle={{ marginTop: 20, backgroundColor: '#212124' }} glowStyle={{ marginTop: 20 }} />

            </View>
            <View style={{ alignItems: 'center', bottom: moderateScale(20) }}>

                <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
                    <TextAtom title={`By continuing, you agree to our`} preset='regularTitle13' style={{ color: Colors.lightGray }} />
                    <TextAtom title={`Terms`} preset='regularTitle13' style={{ color: Colors.white, textDecorationLine: "underline" }} />
                    <TextAtom title={`&`} preset='regularTitle13' style={{ color: Colors.lightGray }} />
                    <TextAtom title={`Privacy`} preset='regularTitle13' style={{ color: Colors.white, textDecorationLine: "underline" }} />
                </View>
                <TextAtom title={`Policy`} preset='regularTitle13' style={{ color: Colors.white, textDecorationLine: 'underline' }} />
            </View>


        </Container>
    )
}

export default loginDefault

const styles = StyleSheet.create({})