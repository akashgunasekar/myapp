import { View, Text, Image, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import axios from "axios";
import Nex from "./Nex";

type Pokemon = {
  name: string;
  image: string;
};

export default function Index() {
  const [list, setList] = useState<Pokemon[]>([]);

  useEffect(() => {
    axios
      .get("https://pokeapi.co/api/v2/pokemon/?limit=20")
      .then((res) => {
        const result = res.data.results.map((item: any, i: number) => ({
          name: item.name,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i + 1}.png`,
        }));
        setList(result);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      
      {/* BIG TITLE */}
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 20,
          color: "#213b00ff",
         
        }}
      >
        POKEMON DATA
      </Text>

      {/* GRID */}
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        {list.map((p, i) => (
          <View
            key={i}
            style={{
              width: "48%", // 2 cards in one row
              backgroundColor: "#fccacaff",
              borderRadius: 20,
              alignItems: "center",
              padding: 10,
              marginBottom: 15,
              borderColor:'#000'
            }}
          >
            <Image
              source={{ uri: p.image }}
              style={{ width: 120, height: 100 }}
            />
            <Text
              style={{
                marginTop: 8,
                fontSize: 16,
                fontWeight: "600",
                textTransform: "capitalize",
              }}
            >
              {p.name}
            </Text>
          </View>
        ))}



      </View>
      <Text style={{
        color:'red',
        fontSize:20
      }}>Next page</Text>
      <Nex></Nex>

     
    </ScrollView>
  );
}
