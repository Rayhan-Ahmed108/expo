import {FlatList, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';
import {useRouter} from "expo-router";

export default function Index() {

    const router = useRouter();

    const data = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December'
    ];

    const MonthItem = ({month}: { month: string }) => (
        <TouchableOpacity style={styles.listItem}
                          onPress={() => {
                              router.push(`/page2?m=${month}`);
                          }}

        >
            <Text style={{fontSize: 24, margin: 10}}>{month}</Text>
            <Ionicons name="chevron-forward" size={24} color="black"/>
        </TouchableOpacity>
    );


    return (
        <View style={styles.container}>

            <FlatList
                style={{marginTop: 5}}
                data={data}
                renderItem={({item}) => <MonthItem month={item}/>}
                keyExtractor={(item, index) => index.toString()}/>

        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eee',
    },

    listItem: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

        backgroundColor: '#f3e7be',
        borderWidth: 1,
        borderLeftWidth: 6,
        borderLeftColor: '#f5a623',
        borderColor: '#ccc',
        marginVertical: 4,
        marginHorizontal: 16,
        borderRadius: 12,
    }
});
