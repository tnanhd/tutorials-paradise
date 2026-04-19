import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

const colorsByType = {
  grass: "#4ade80",
  fire: "#f87171",
  water: "#60a5fa",
  bug: "#a3e635",
  normal: "#9ca3af",
  flying: "#7dd3fc",
  poison: "#c084fc",
  electric: "#facc15",
  ground: "#ca8a04",
  fairy: "#f9a8d4",
  fighting: "#fb923c",
  psychic: "#f472b6",
  rock: "#6b7280",
  ghost: "#818cf8",
  ice: "#67e8f9",
  dragon: "#2563eb",
};

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  console.log(JSON.stringify(pokemons[0], null, 2));
  useEffect(() => {
    fetchPokemons();
  }, []);

  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=10",
      );
      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: details.name,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default,
            types: details.types,
          };
        }),
      );

      setPokemons(detailedPokemons);
    } catch (error) {
      console.error("Error fetching pokemons:", error);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{
        gap: 16,
        padding: 16,
      }}
    >
      {pokemons.map((pokemon, index) => (
        <Link
          key={index}
          href={{ pathname: "/details", params: { name: pokemon.name } }}
          style={{
            // @ts-ignore
            backgroundColor: colorsByType[pokemon.types[0].type.name] + 50,
            padding: 20,
            borderRadius: 20,
          }}
        >
          <View>
            <Text style={styles.name}>{pokemon?.name}</Text>
            <Text style={styles.type}>
              Types: {pokemon?.types.map((t) => t.type.name).join(", ")}
            </Text>
            <View style={{ flexDirection: "row" }}>
              <Image source={{ uri: pokemon?.image }} style={styles.image} />
              <Image
                source={{ uri: pokemon?.imageBack }}
                style={styles.image}
              />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  name: {
    textAlign: "center",
    fontSize: 28,
    fontWeight: "bold",
  },
  type: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    color: "gray",
  },
  image: {
    width: 150,
    height: 150,
  },
});
