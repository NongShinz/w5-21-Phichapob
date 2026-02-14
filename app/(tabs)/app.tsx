import {View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Add(){
    // ประกาศตัวแปร
    const [Name, setName] = useState("")
    const [Price, setPrice] = useState("")
    const[allSnack, setAllSnack] = useState("")

    useEffect(()=>{
        loadSnack()
    }, [allSnack])

    async function loadSnack(){
        const data = await AsyncStorage.getItem("snack")
        if(data != null){
            setAllSnack(JSON.parse(data))
        }
        
    }

    async function addSnack() {
        //เตรียมข้อมูล
        const snack = {
            snackName : Name,
            snackPrice : Price
        }

        //ทดสอบ
        console.log(snack)

        const newSnack = [...allSnack, snack]
        await AsyncStorage.setItem("snack", JSON.stringify(newSnack))
        setName("")
        setPrice("")
    }

    return(
        <View style={myStyle.container}>
        <Text style={myStyle.header}>เพิ่มรายการอาหาร</Text>
    
        <View style={myStyle.card}>
            <Text style={myStyle.preview}>Preview: {Name || '...'} | {Price || '0'}</Text>
        
            <Text style={myStyle.label}>ชื่ออาหาร</Text>
            <TextInput 
                style={myStyle.input} 
                placeholder="เช่น มันฝรั่งทอด"
                value={Name} 
                onChangeText={setName}
            />

            <Text style={myStyle.label}>ราคา (บาท)</Text>
            <TextInput 
                style={myStyle.input} 
                placeholder="0.00"
                value={Price} 
                onChangeText={setPrice}
                keyboardType="numeric" // บังคับแป้นพิมพ์ตัวเลข
            />

            <TouchableOpacity style={myStyle.button} onPress={addSnack}>
                <Text style={myStyle.buttonText}>บันทึกข้อมูล</Text>
            </TouchableOpacity>
        </View>
    </View>
    )
}

const myStyle = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5, // สำหรับ Android
    },
    preview: {
        fontSize: 16,
        color: '#666',
        marginBottom: 15,
        fontStyle: 'italic',
        textAlign: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        paddingBottom: 10,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#444',
        marginBottom: 5,
    },
    input: {
        backgroundColor: '#fafafa',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        fontSize: 16,
    },
    button: {
        backgroundColor: '#007AFF', // สีฟ้า iOS
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});