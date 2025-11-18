import { StyleSheet } from "react-native";
import { themes } from "../../global/themes";

export const style = StyleSheet.create({
    boxInput:{
        width: '100%',
        height: 40,
        borderWidth:1,
        borderRadius:40,
        borderColor: themes.colors.background,
        marginTop: 10,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        backgroundColor: themes.colors.border
    },
    input:{
        height: '100%',
        width: '92%',
        borderRadius: 40,
        backgroundColor: themes.colors.border
    },
    titleInput:{
        marginLeft: 5,
        color: themes.colors.textPrimary,
        marginTop: 20
    },
    Icon:{
        width: '100%'
    },
    Button:{
        width: '10%'
    }
});
