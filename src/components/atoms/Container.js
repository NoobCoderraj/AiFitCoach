import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Container = ({ children, scrollViewEnabled = true, style }) => {
    if (scrollViewEnabled) {
        return (
            <SafeAreaView style={[styles.container, { backgroundColor: 'transparent' }]} edges={['top', 'right', 'left', 'bottom']} >

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                    style={styles.scrollContainer}
                    contentContainerStyle={styles.scrollContent}
                >
                    {children}
                </ScrollView>
            </SafeAreaView>
        )
    }
    return (
        <SafeAreaView style={[styles.container, { backgroundColor: 'black' }]} edges={['top', 'right', 'left', 'bottom']} >
            <View style={[styles.container, styles.contentContainer]}>
                {children}
            </View>

        </SafeAreaView>
    )
}

export default Container

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    scrollContainer: {
        flexGrow: 1,
    },
    scrollContent: {
        flexGrow: 1

    },
    contentContainer: {

    }

})