import React, {useState} from "react";
import {View, Text, TouchableHighlight, StyleSheet, Image} from "react-native";

function Cabecalho(){

    return(
        <View style={estilos.cabecalho}>
            <Text style={estilos.tituloCabecalho}>DSV - MOBILE</Text>

            <Image
            source={{uri:"https://reactnative.dev/img/tiny_logo.png"}}
            style={estilos.imagem}
            />
        </View>
    )
}

function Corpo(){

    const [enunciado, setEnunciado] = useState("Clique no Botão para trocar a cor do fundo da tela!");
    const [descricao, setDescricao] = useState("");
    const [corFundo, setCorFundo] = useState("white");

    function alteraState(){

        if(corFundo == "white"){
            setEnunciado("A cor do fundo do Componente Conteudo foi trocada para cinza. Clique novamente para voltar ao estado inicial.");
            setDescricao("Texto inserido em tempo real");
            setCorFundo("gray");
        }else{
            setEnunciado("Clique no Botão para trocar a cor do fundo da tela!");
            setDescricao("");
            setCorFundo("white");
        }

    }

    return(
        <View style={[estilos.corpo,{backgroundColor: corFundo}]}>
            <Text style={estilos.tituloCorpo}>UseState</Text>

            <Text>{enunciado}</Text>

            <TouchableHighlight
                onPress={alteraState}
                style={estilos.botao}
            >
                <Text style={estilos.textoBotao}>CLIQUE AQUI</Text>
            </TouchableHighlight>

            <Text>{descricao}</Text>
        </View>
    )
}

function Rodape(){

    return(
        <View style={estilos.rodape}>
            <Text>Luiz Fernando Corcini</Text>
            <Text>{"<dd/mm/aaaa>"}</Text>
        </View>
    )
}

export default function App(){

    return(
        <View style={estilos.container}>
            <Cabecalho/>
            <Corpo/>
            <Rodape/>
        </View>
    )
}

const estilos = StyleSheet.create({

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

})