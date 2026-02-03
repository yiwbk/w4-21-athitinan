import { View, Text, TextInput, TouchableOpacity, StyleSheet} from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
export default function Home(){
    const [value, setValue] = useState("")
    const[animlName, setAnimalName] = useState("")

    useEffect(()=>{
        loadAnimal()
    }, [])

    async function saveAnima(){
        await AsyncStorage.setItem("animal", value)
        setAnimalName(value)
        setValue("")
        
    }

    async function loadAnimal(){
        const a = await AsyncStorage.getItem("animal")
        setAnimalName(a!. toString())
        if(a == ""){
            setAnimalName("ยังไม่ได้บันทึกค่า")
        }else{
            setAnimalName(a!)
        }
    }
    

    async function removeAnimal(){
        await AsyncStorage.removeItem("animal")
        setAnimalName("")
    }


    return(
        <View style={myStyle.container}>
            <Text>
                Animal : {animlName}
            </Text>

            <TextInput style={myStyle.input} value={value} onChangeText={setValue}/>

            <TouchableOpacity onPress={saveAnima}>
                <Text>บันทึก</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={removeAnimal}>
                <Text>ลบ</Text>
            </TouchableOpacity>

        </View>
    )
}

const myStyle=StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    },
    input:{
        borderWidth:1,
        width:"80%"
    }
})