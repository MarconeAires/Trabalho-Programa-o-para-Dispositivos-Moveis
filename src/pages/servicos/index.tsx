// ServicesScreen.tsx
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  Animated,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import { useFonts, Poppins_400Regular, Poppins_700Bold } from "@expo-google-fonts/poppins";

// --- Paleta de cores ---
const themes = {
  colors: {
    background: "#FFFFFF",
    surface: "#FFFFFF",
    surfaceDark: "#F9F9F9",
    textPrimary: "#222222",
    textSecondary: "#CCCCCC",
    accent: "#986C6A",
    highlight: "#B8860B",
    tagBackground: "#B8860B", // destaque das tags
    tagText: "#FFFFFF",
  },
  radius: { sm: 8, md: 16, lg: 26, full: 999 },
  shadow: {
    soft: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.08,
      shadowRadius: 10,
      elevation: 3,
    },
    default: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 6,
    },
  },
};

interface Service {
  id: string;
  title: string;
  duration: string;
  price: string;
  selected: boolean;
  tags: string[];
  image: string;
  featured?: boolean;
}

// --- Exemplo de serviços (50 itens fictícios, alguns com destaque) ---
const servicesData: Service[] = [
  { id: "1", title: "Corte Feminino", duration: "45 min", price: "R$35", selected: false, tags: ["Cabelo", "Feminino"], image: "https://i.pravatar.cc/100?img=11", featured: true },
  { id: "2", title: "Corte Masculino", duration: "30 min", price: "R$25", selected: false, tags: ["Cabelo", "Masculino"], image: "https://i.pravatar.cc/100?img=12" },
  { id: "3", title: "Penteado", duration: "1h", price: "R$60", selected: false, tags: ["Cabelo"], image: "https://i.pravatar.cc/100?img=13", featured: true },
  { id: "4", title: "Manicure Simples", duration: "40 min", price: "R$30", selected: false, tags: ["Unhas"], image: "https://i.pravatar.cc/100?img=14" },
  { id: "5", title: "Pedicure Simples", duration: "50 min", price: "R$35", selected: false, tags: ["Unhas"], image: "https://i.pravatar.cc/100?img=15" },
  { id: "6", title: "Manicure Francesa", duration: "50 min", price: "R$45", selected: false, tags: ["Unhas"], image: "https://i.pravatar.cc/100?img=16", featured: true },
  { id: "7", title: "Pedicure Francesa", duration: "55 min", price: "R$50", selected: false, tags: ["Unhas"], image: "https://i.pravatar.cc/100?img=17" },
  { id: "8", title: "Coloração Simples", duration: "1h30", price: "R$120", selected: false, tags: ["Cabelo", "Coloração"], image: "https://i.pravatar.cc/100?img=18", featured: true },
  { id: "9", title: "Mechas", duration: "2h", price: "R$180", selected: false, tags: ["Cabelo", "Coloração"], image: "https://i.pravatar.cc/100?img=19" },
  { id: "10", title: "Hidratação Capilar", duration: "1h", price: "R$70", selected: false, tags: ["Cabelo", "Tratamento"], image: "https://i.pravatar.cc/100?img=20" },
  { id: "11", title: "Botox Capilar", duration: "1h30", price: "R$150", selected: false, tags: ["Cabelo", "Tratamento"], image: "https://i.pravatar.cc/100?img=21", featured: true },
  { id: "12", title: "Relaxamento Capilar", duration: "2h", price: "R$200", selected: false, tags: ["Cabelo", "Tratamento"], image: "https://i.pravatar.cc/100?img=22" },
  { id: "13", title: "Escova Simples", duration: "30 min", price: "R$40", selected: false, tags: ["Cabelo"], image: "https://i.pravatar.cc/100?img=23" },
  { id: "14", title: "Escova Modeladora", duration: "45 min", price: "R$60", selected: false, tags: ["Cabelo"], image: "https://i.pravatar.cc/100?img=24" },
  { id: "15", title: "Maquiagem Social", duration: "1h", price: "R$80", selected: false, tags: ["Rosto", "Maquiagem"], image: "https://i.pravatar.cc/100?img=25", featured: true },
  { id: "16", title: "Maquiagem Noiva", duration: "2h", price: "R$200", selected: false, tags: ["Rosto", "Maquiagem"], image: "https://i.pravatar.cc/100?img=26" },
  { id: "17", title: "Depilação Axila", duration: "20 min", price: "R$25", selected: false, tags: ["Depilação"], image: "https://i.pravatar.cc/100?img=27" },
  { id: "18", title: "Depilação Pernas", duration: "45 min", price: "R$60", selected: false, tags: ["Depilação"], image: "https://i.pravatar.cc/100?img=28" },
  { id: "19", title: "Depilação Buço", duration: "15 min", price: "R$15", selected: false, tags: ["Depilação"], image: "https://i.pravatar.cc/100?img=29" },
  { id: "20", title: "Design de Sobrancelhas", duration: "30 min", price: "R$40", selected: false, tags: ["Rosto", "Sobrancelhas"], image: "https://i.pravatar.cc/100?img=30", featured: true },
  { id: "21", title: "Micropigmentação de Sobrancelhas", duration: "2h", price: "R$250", selected: false, tags: ["Rosto", "Sobrancelhas"], image: "https://i.pravatar.cc/100?img=31" },
  { id: "22", title: "Limpeza de Pele", duration: "1h", price: "R$90", selected: false, tags: ["Rosto", "Estética"], image: "https://i.pravatar.cc/100?img=32" },
  { id: "23", title: "Peeling Facial", duration: "1h", price: "R$120", selected: false, tags: ["Rosto", "Estética"], image: "https://i.pravatar.cc/100?img=33" },
  { id: "24", title: "Massagem Relaxante", duration: "1h", price: "R$100", selected: false, tags: ["Corpo", "Massagem"], image: "https://i.pravatar.cc/100?img=34" },
  { id: "25", title: "Massagem Modeladora", duration: "1h", price: "R$120", selected: false, tags: ["Corpo", "Massagem"], image: "https://i.pravatar.cc/100?img=35", featured: true },
  { id: "26", title: "Banho de Lua", duration: "1h30", price: "R$150", selected: false, tags: ["Estética", "Corpo"], image: "https://i.pravatar.cc/100?img=36" },
  { id: "27", title: "Alongamento de Cílios", duration: "1h30", price: "R$180", selected: false, tags: ["Rosto", "Cílios"], image: "https://i.pravatar.cc/100?img=37" },
  { id: "28", title: "Design de Unhas em Gel", duration: "1h", price: "R$80", selected: false, tags: ["Unhas", "Gel"], image: "https://i.pravatar.cc/100?img=38" },
  { id: "29", title: "Alongamento de Unhas Acrílico", duration: "1h30", price: "R$120", selected: false, tags: ["Unhas", "Acrílico"], image: "https://i.pravatar.cc/100?img=39", featured: true },
  { id: "30", title: "Manicure Spa", duration: "1h", price: "R$50", selected: false, tags: ["Unhas"], image: "https://i.pravatar.cc/100?img=40" },
  { id: "31", title: "Pedicure Spa", duration: "1h", price: "R$55", selected: false, tags: ["Unhas"], image: "https://i.pravatar.cc/100?img=41" },
  { id: "32", title: "Cabelo Infantil", duration: "30 min", price: "R$20", selected: false, tags: ["Cabelo", "Infantil"], image: "https://i.pravatar.cc/100?img=42" },
  { id: "33", title: "Penteado Infantil", duration: "40 min", price: "R$35", selected: false, tags: ["Cabelo", "Infantil"], image: "https://i.pravatar.cc/100?img=43" },
  { id: "34", title: "Escova Progressiva", duration: "2h", price: "R$220", selected: false, tags: ["Cabelo", "Tratamento"], image: "https://i.pravatar.cc/100?img=44", featured: true },
  { id: "35", title: "Corte Infantil Masculino", duration: "25 min", price: "R$20", selected: false, tags: ["Cabelo", "Infantil"], image: "https://i.pravatar.cc/100?img=45" },
  { id: "36", title: "Hidratação Capilar Infantil", duration: "45 min", price: "R$35", selected: false, tags: ["Cabelo", "Infantil", "Tratamento"], image: "https://i.pravatar.cc/100?img=46" },
  { id: "37", title: "Limpeza de Pele Profunda", duration: "1h30", price: "R$130", selected: false, tags: ["Rosto", "Estética"], image: "https://i.pravatar.cc/100?img=47" },
  { id: "38", title: "Peeling Químico", duration: "1h30", price: "R$150", selected: false, tags: ["Rosto", "Estética"], image: "https://i.pravatar.cc/100?img=48", featured: true },
  { id: "39", title: "Massagem Terapêutica", duration: "1h", price: "R$120", selected: false, tags: ["Corpo", "Massagem"], image: "https://i.pravatar.cc/100?img=49" },
  { id: "40", title: "Escova Detox", duration: "45 min", price: "R$65", selected: false, tags: ["Cabelo", "Tratamento"], image: "https://i.pravatar.cc/100?img=50" },
  { id: "41", title: "Maquiagem Básica", duration: "45 min", price: "R$50", selected: false, tags: ["Rosto", "Maquiagem"], image: "https://i.pravatar.cc/100?img=51" },
  { id: "42", title: "Design de Sobrancelhas Fio a Fio", duration: "1h", price: "R$120", selected: false, tags: ["Rosto", "Sobrancelhas"], image: "https://i.pravatar.cc/100?img=52", featured: true },
  { id: "43", title: "Depilação Costas", duration: "30 min", price: "R$50", selected: false, tags: ["Depilação"], image: "https://i.pravatar.cc/100?img=53" },
  { id: "44", title: "Depilação Braços", duration: "30 min", price: "R$40", selected: false, tags: ["Depilação"], image: "https://i.pravatar.cc/100?img=54" },
  { id: "45", title: "Banho de Lua Masculino", duration: "1h", price: "R$100", selected: false, tags: ["Estética", "Masculino"], image: "https://i.pravatar.cc/100?img=55" },
  { id: "46", title: "Relaxamento Facial", duration: "45 min", price: "R$90", selected: false, tags: ["Rosto", "Estética"], image: "https://i.pravatar.cc/100?img=56" },
  { id: "47", title: "Alongamento de Cílios Volume", duration: "2h", price: "R$250", selected: false, tags: ["Rosto", "Cílios"], image: "https://i.pravatar.cc/100?img=57", featured: true },
  { id: "48", title: "Maquiagem Artística", duration: "1h30", price: "R$150", selected: false, tags: ["Rosto", "Maquiagem"], image: "https://i.pravatar.cc/100?img=58" },
  { id: "49", title: "Tratamento Anti-queda Capilar", duration: "1h", price: "R$180", selected: false, tags: ["Cabelo", "Tratamento"], image: "https://i.pravatar.cc/100?img=59" },
  { id: "50", title: "Corte Masculino + Barba", duration: "50 min", price: "R$60", selected: false, tags: ["Cabelo", "Masculino", "Barba"], image: "https://i.pravatar.cc/100?img=60", featured: true },
];


// --- Tags do filtro ---
const tags = ["Todos", "Cabelo", "Unhas", "Estética", "Rosto", "Corpo", "Coloração", "Tratamento", "Sobrancelhas", "Maquiagem", "Cílios", "Massagem", "Depilação", "Gel", "Acrílico", "Infantil", "Masculino", "Feminino", "Barba"];


// --- Função para remover acentos e normalizar texto ---
const normalizeText = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove acentos
    .toUpperCase()
    .trim();

export default function ServicesScreen() {
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get("window");

  const [services, setServices] = useState<Service[]>(servicesData);
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("Todos");
  const [searchVisible, setSearchVisible] = useState(false);
  const inputWidth = useRef(new Animated.Value(40)).current;
  const flatListRef = useRef<FlatList>(null);

  const [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_700Bold });
  if (!fontsLoaded) return null;

  const toggleSearch = () => {
    setSearchVisible(prev => !prev);
    Animated.timing(inputWidth, {
      toValue: searchVisible ? 40 : width - 60,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  // --- HEADER RESPONSIVO ---
  const headerPaddingTop = Math.max(Math.min(insets.top + 10, 30), 5);

  // --- Filtra serviços por busca e tag (normalizando textos) ---
  const filteredServices = services
    .filter(s => {
      const searchNormalized = normalizeText(search);
      const titleNormalized = normalizeText(s.title);
      const tagsNormalized = s.tags.map(tag => normalizeText(tag));

      const matchesSearch =
        searchNormalized === "" ||
        titleNormalized.includes(searchNormalized) ||
        tagsNormalized.some(tag => tag.includes(searchNormalized));

      const matchesTag =
        selectedTag === "Todos" || tagsNormalized.includes(normalizeText(selectedTag));

      return matchesSearch && matchesTag;
    })
    .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  const toggleSelect = (id: string) => {
    setServices(prev => prev.map(s => (s.id === id ? { ...s, selected: !s.selected } : s)));
  };

  const selectedCount = services.filter(s => s.selected).length;

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* --- HEADER --- */}
      <View style={[styles.header, { paddingTop: headerPaddingTop }]}>
        <Text style={styles.headerTitle}>Serviços</Text>

        {/* Input de busca animado */}
        <Animated.View style={[styles.searchContainer, { width: inputWidth }]}>
          <TouchableOpacity onPress={toggleSearch}>
            <MaterialIcons name="search" size={24} color={themes.colors.textPrimary} />
          </TouchableOpacity>
          {searchVisible && (
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar serviço"
              value={search}
              onChangeText={setSearch}
              autoFocus
            />
          )}
        </Animated.View>

        {/* Tags */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tagsScroll}>
          {tags.map(tag => (
            <TouchableOpacity
              key={tag}
              style={[
                styles.tag,
                selectedTag === tag && { backgroundColor: themes.colors.highlight },
              ]}
              onPress={() => {
                setSelectedTag(tag);
                setTimeout(() => flatListRef.current?.scrollToOffset({ offset: 0, animated: true }), 50);
              }}
            >
              <Text style={[styles.tagText, selectedTag === tag && { color: themes.colors.tagText }]}>{tag}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* --- LISTA DE SERVIÇOS --- */}
      <FlatList
        ref={flatListRef}
        data={filteredServices}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { width: width - 40 }]}
            activeOpacity={0.8}
            onPress={() => toggleSelect(item.id)}
          >
            <Image source={{ uri: item.image }} style={styles.cardImage} />
            <View style={styles.cardContent}>
              <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 4 }}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                {item.featured && <Feather name="star" size={18} color="#FFD700" />}
              </View>
              <Text style={styles.cardInfo}>{item.duration} / {item.price}</Text>
              <View style={styles.cardTagsContainer}>
                {item.tags.map(tag => (
                  <View key={tag} style={[styles.cardTag, { backgroundColor: themes.colors.tagBackground }]}>
                    <Text style={[styles.cardTagText, { color: themes.colors.tagText }]}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
            <View style={[styles.circle, item.selected && { backgroundColor: themes.colors.accent }]} />
          </TouchableOpacity>
        )}
      />

      {/* --- BOTÃO FIXO --- */}
      {selectedCount > 0 && (
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.nextButton} activeOpacity={0.8}>
            <Text style={styles.nextButtonText}>
              Avançar ({selectedCount} Serviço{selectedCount > 1 ? "s" : ""} Selecionado{selectedCount > 1 ? "s" : ""})
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: themes.colors.background },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    backgroundColor: themes.colors.background,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: "Poppins_700Bold",
    color: themes.colors.textPrimary,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 40,
    backgroundColor: themes.colors.surfaceDark,
    borderRadius: 12,
    paddingHorizontal: 8,
    marginTop: 10,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    marginLeft: 8,
    fontSize: 16,
    color: themes.colors.textPrimary,
  },
  tagsScroll: { paddingVertical: 10 },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: themes.radius.full,
    backgroundColor: themes.colors.surfaceDark,
    marginRight: 10,
  },
  tagText: { fontSize: 12, color: themes.colors.textPrimary },

  card: {
    flexDirection: "row",
    backgroundColor: themes.colors.surface,
    borderRadius: themes.radius.md,
    marginBottom: 15,
    marginHorizontal: 20,
    padding: 12,
    ...themes.shadow.soft,
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardImage: { width: 70, height: 70, borderRadius: 35, marginRight: 12 },
  cardContent: { flex: 1, marginRight: 10 },
  cardTitle: { fontSize: 16, fontFamily: "Poppins_700Bold", color: themes.colors.textPrimary, flex: 1 },
  cardInfo: { fontSize: 13, fontFamily: "Poppins_400Regular", color: themes.colors.textSecondary, marginBottom: 6 },
  cardTagsContainer: { flexDirection: "row", flexWrap: "wrap" },
  cardTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: themes.radius.full,
    marginRight: 6,
    marginBottom: 4,
  },
  cardTagText: { fontSize: 11 },

  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: themes.colors.surfaceDark,
    borderWidth: 1,
    borderColor: themes.colors.textSecondary,
  },

  buttonContainer: { position: "absolute", bottom: 20, left: 20, right: 20 },
  nextButton: {
    height: 50,
    backgroundColor: themes.colors.accent,
    borderRadius: themes.radius.full,
    justifyContent: "center",
    alignItems: "center",
    ...themes.shadow.default,
  },
  nextButtonText: {
    fontSize: 16,
    fontFamily: "Poppins_700Bold",
    color: "#FFFFFF",
  },
});
