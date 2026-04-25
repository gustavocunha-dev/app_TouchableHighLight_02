import {StyleSheet} from "react-native";

export const estilos = StyleSheet.create({

    container:{
        flex:1,
        justifyContent:"space-between",
        alignItems:"center",
        paddingVertical:40
    },

    cabecalho:{
        alignItems:"center"
    },

    tituloCabecalho:{
        fontSize:25,
        fontWeight:"bold",
        marginBottom:20
    },

    imagem:{
        width:100,
        height:100,
        marginBottom:20
    },

    corpo:{
        width:"100%",
        alignItems:"center",
        padding:30
    },

    tituloCorpo:{
        fontSize:35,
        color:"darkred",
        marginBottom:30
    },

    botao:{
        backgroundColor:"darkred",
        padding:20,
        borderRadius:25,
        marginTop:20,
        marginBottom:20
    },

    textoBotao:{
        color:"white",
        fontWeight:"bold"
    },

    rodape:{
        flexDirection:"row",
        gap:10
    }

});