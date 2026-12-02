import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function AppHeader() {
    return(
        <SafeAreaView style={styles.header}>
            <Text style={styles.title}>FitLife Tracker</Text>
            <Text style={styles.subtitle}>Daily Fitness Tracker</Text>
        </SafeAreaView>
    );
}
    const styles = StyleSheet.create({
        header: {
            alignItems:'Center',
            paddingVertical: 14,
        },
          
        title: {
            fontSize: 28,
            fontWeight: 'bold',
            color: '#0f172A',
        },
        subtitle: {
            fontSize: 13,
            color: '#475569',
        },
    });