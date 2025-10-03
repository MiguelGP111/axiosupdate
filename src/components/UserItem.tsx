import React from "react";
import {View, Text, Button, StyleSheet} from "react-native"

interface Props {
    user: any
}

const UserItem =({user}: Props) => {
    const dateStr = user.creadoEn ?? user.createdAt ?? ''
    return (
        <View style = {styles.card}>
            <Text style={styles.name}>{user.nombre}</Text>
            <Text>{user.email}</Text>
            {dateStr ? <Text style= {styles.date}>{new Date(dateStr).toLocaleString()}</Text> : null}
        </View>
    )
}

const styles = StyleSheet.create({
    card:{
        padding: 12,
        marginVertical: 6,
        borderWidth: 1,
        borderColor: '#dddd',
        borderRadius: 8,
    },
    name:{
        fontWeight: 'bold',
        marginBottom: 6,
    },
    date:{
        fontStyle: 'italic',
        color: '#666',
        marginTop: 6,
    }
})

export default UserItem