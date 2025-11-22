import { StyleSheet, View, Text } from "react-native";

const PolicyInfoPage = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Dziękujemy za korzystanie z naszej aplikacji mobilnej! Dbamy o Twoją
        prywatność i chcemy, abyś poczuł się pewnie korzystając z naszych usług.
        Poniżej znajdziesz informacje dotyczące tego, jak gromadzimy, używamy i
        chronimy Twoje dane osobowe. 1. Rodzaj zbieranych danych: Aplikacja
        zbiera jedynie niezbędne informacje niezbędne do jej poprawnego
        funkcjonowania. Może to obejmować dane takie jak imię, email oraz hasło. 2. Cel zbierania danych:
        Zebrane dane są używane wyłącznie w celu dostarczenia Ci lepszych usług
        i personalizacji treści. Nie udostępniamy Twoich danych osobowych osobom
        trzecim bez Twojej zgody. 3. Bezpieczeństwo danych: Dbamy o
        bezpieczeństwo Twoich danych. Stosujemy odpowiednie środki ochronne, aby
        zapobiec nieautoryzowanemu dostępowi, utracie lub manipulacji
        informacji. 4. Zgoda użytkownika: Korzystając z naszej aplikacji,
        wyrażasz zgodę na zbieranie i przetwarzanie danych zgodnie z niniejszą
        polityką prywatności. 5. Prawa użytkownika: Masz prawo do dostępu do
        swoich danych osobowych, ich poprawiania lub usuwania. W celu skorzystania z tych praw skontaktuj się z nami pod
        adresem rehabapp@info.pl 6. Zmiany w polityce prywatności: Mamy prawo do
        aktualizacji tej polityki w dowolnym momencie. Wprowadzone zmiany
        zostaną opublikowane w aplikacji, dlatego zalecamy regularne sprawdzanie
        naszej polityki prywatności. Dziękujemy za korzystanie z naszej
        aplikacji i zaufanie, jakim nas obdarzyłeś!
      </Text>
    </View>
  );
};

export default PolicyInfoPage;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  text: {
    textAlign: "justify",
  },
});
