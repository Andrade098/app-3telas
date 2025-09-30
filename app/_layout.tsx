import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="loja" options={{ title: "Bolos do Flávio" }} />
      <Stack.Screen name="perfil" options={{ title: "Meu Perfil" }} />
      <Stack.Screen name="cartao" options={{ title: "Cartão Mercado Pago" }} /> {/* ADICIONEI ESTA LINHA */}
    </Stack>
  );
}