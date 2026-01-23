import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Container = ({ children }) => {
    return (
        <SafeAreaView style={styles.container} edges={['top', 'right', 'left', 'bottom']}>
            <ScrollView
                showsHorizontalScrollIndicator={false}
                style={styles.scrollContainer}>
                {children}
            </ScrollView>
        </SafeAreaView>
    )
}

export default Container

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    scrollContainer: {
        flexGrow: 1
    }
})