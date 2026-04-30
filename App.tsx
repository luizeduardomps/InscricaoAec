import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Switch,
  Image,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { ScreenWrapper } from "./components/ScreenWrapper";
import { FormInput } from "./components/FormInput";
import { FormButton } from "./components/FormButton";

export default function InscricaoCampeonato() {
  // Requisito 2: Ciclo de Vida (loading simulado)
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Requisito 6: Gerenciamento de Estado (useState) para 3+ campos
  const [nome, setNome] = useState<string>("");
  const [equipe, setEquipe] = useState<string>("");
  const [dataNascimento, setDataNascimento] = useState<string>("");

  // Requisito 7: Switch
  const [aceitaTermos, setAceitaTermos] = useState<boolean>(false);

  // Estados de erro
  const [erros, setErros] = useState({ nome: "", equipe: "", data: "" });
  const [isSubmitDisabled, setIsSubmitDisabled] = useState<boolean>(true);
  // Efeito de Montagem: Simula o loading inicial
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer); // Limpeza do timer
  }, []);

  // Requisito 9: Efeito de Monitoramento para habilitar/desabilitar botão
  useEffect(() => {
    // Validação de negócio simples
    const nomeValido = nome.trim().length >= 3;
    const equipeValida = equipe.trim().length >= 3;
    const dataValida = dataNascimento.length === 10; // Ex: DD/MM/YYYY

    if (nomeValido && equipeValida && dataValida && aceitaTermos) {
      setIsSubmitDisabled(false);
    } else {
      setIsSubmitDisabled(true);
    }
  }, [nome, equipe, dataNascimento, aceitaTermos]);

  // Funções de atualização com validação em tempo real
  const handleNomeChange = (texto: string) => {
    setNome(texto);
    if (texto.length > 0 && texto.length < 3) {
      setErros((prev) => ({
        ...prev,
        nome: "O nome precisa ter pelo menos 3 caracteres",
      }));
    } else {
      setErros((prev) => ({ ...prev, nome: "" }));
    }
  };

  const handleEquipeChange = (texto: string) => {
    setEquipe(texto);
    if (texto.length > 0 && texto.length < 3) {
      setErros((prev) => ({
        ...prev,
        equipe: "O nome da equipe está muito curto",
      }));
    } else {
      setErros((prev) => ({ ...prev, equipe: "" }));
    }
  };

  const handleDataChange = (texto: string) => {
    setDataNascimento(texto);
    const regex = /^\d{2}\/\d{2}\/\d{4}$/; // Formato DD/MM/YYYY
    if (texto.length > 0 && !regex.test(texto)) {
      setErros((prev) => ({ ...prev, data: "Use o formato DD/MM/YYYY" }));
    } else {
      setErros((prev) => ({ ...prev, data: "" }));
    }
  };

  // Requisito 10: Ação de Submissão
  const handleSubmit = () => {
    const payload = {
      atleta: nome,
      time: equipe,
      nascimento: dataNascimento,
      termosAceitos: aceitaTermos,
      campeonato: "1° Campeonato de Futebol 7",
      timestamp: new Date().toISOString(),
    };

    // Mantemos o log para nós desenvolvedores
    console.log("[LOG] Submissão Realizada com Sucesso!");
    console.table(payload);

    // O Retorno Visual para o Usuário
    Alert.alert(
      "Inscrição Confirmada! ⚽",
      `O atleta ${nome} foi inscrito com sucesso na equipe ${equipe}. Prepare as chuteiras!`,
      [
        {
          text: "Maravilha!",
          onPress: () => {
            // Limpa o formulário quando o usuário fecha o alerta
            setNome("");
            setEquipe("");
            setDataNascimento("");
            setAceitaTermos(false);
            setErros({ nome: "", equipe: "", data: "" }); // Zera os erros também
          },
        },
      ],
    );
  };

  // Tela de Loading (Requisito 2)
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4DA8DA" />
        <Text style={styles.loadingText}>Sistema Carregado...</Text>
      </View>
    );
  }

  return (
    <ScreenWrapper>
      {/* Requisito 3: Identidade Visual (Image) */}
      <View style={styles.header}>
        <Image
          source={require("./assets/lobinho.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>AEC</Text>
        <Text style={styles.subtitle}>INSCRIÇÃO FUTEBOL 7</Text>
      </View>

      {/* Formulário (Requisitos 4 e 6) */}
      <FormInput
        label="NOME COMPLETO DO TÉCNICO"
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={handleNomeChange}
        error={erros.nome}
      />

      <FormInput
        label="NOME DA EQUIPE"
        placeholder="Sua equipe para o campeonato"
        value={equipe}
        onChangeText={handleEquipeChange}
        error={erros.equipe}
      />

      <FormInput
        label="DATA DE NASCIMENTO"
        placeholder="DD/MM/YYYY"
        value={dataNascimento}
        onChangeText={handleDataChange}
        maxLength={10}
        error={erros.data}
      />

      {/* Requisito 7: Switch */}
      <View style={styles.switchContainer}>
        <Text style={styles.switchLabel}>
          Confirmo que as informações estão corretas e aceito os termos do
          campeonato.
        </Text>
        <Switch
          trackColor={{ false: "#3A3F47", true: "#4DA8DA" }}
          thumbColor={aceitaTermos ? "#FFFFFF" : "#f4f3f4"}
          onValueChange={setAceitaTermos}
          value={aceitaTermos}
        />
      </View>

      {/* Requisito 8: Componente de Botão */}
      <FormButton
        title="CONFIRMAR INSCRIÇÃO"
        onPress={handleSubmit}
        disabled={isSubmitDisabled}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#1E2128",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#FFFFFF",
    marginTop: 16,
    fontSize: 16,
    fontWeight: "bold",
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 12,
  },
  title: {
    color: "#4DA8DA",
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 2,
    marginBottom: 4,
  },
  subtitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  switchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#2A2E35",
    padding: 16,
    borderRadius: 8,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#3A3F47",
  },
  switchLabel: {
    color: "#CCCCCC",
    fontSize: 12,
    flex: 1,
    marginRight: 16,
    lineHeight: 18,
  },
});
