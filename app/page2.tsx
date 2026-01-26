import {StyleSheet, Text, View} from "react-native";
import {useLocalSearchParams} from "expo-router";

export default function Page2() {

    const params = useLocalSearchParams()
    const month = params.m as string

    const monthWith31Days = ["January", "March", "May", "July", "August", "October", "December"]

    let days = '';
    if (String(monthWith31Days).includes(month)) {
        days = '31';
    } else if (month === 'February') {
        //check for leap year
        const year = new Date().getFullYear();
        if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
            days = '29';
        } else {
            days = '28';
        }
    } else {
        days = '30';
    }


    return (
        <View style={styles.container}>
            <Text style={styles.leadingText}> {params.m} </Text>
            <Text style={styles.subText}> has</Text>
            <Text style={styles.leadingText}> {days} </Text>
            <Text>
                days.
            </Text>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#eee',
        justifyContent: 'center',
        alignItems: 'center',
    },
    leadingText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: 'blue',
    },
    subText: {
        fontSize: 18,
        color: 'gray',
    },


});
