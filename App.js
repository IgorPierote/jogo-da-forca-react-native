import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const JogoDaForca = () => {
  const palavrasEDicas = [
    { palavra: 'MARIO', dica: 'Encanador famoso da Nintendo' },
    { palavra: 'SONIC', dica: 'O ouriço azul mais rápido dos games' },
    { palavra: 'CASTLEVANIA', dica: 'Série de jogos com caçadores de vampiros' },
    { palavra: 'ZELDA', dica: 'Franquia lendária com o herói Link' },
    { palavra: 'METROID', dica: 'Jogo de exploração espacial com Samus Aran' },
    { palavra: 'DONKEYKONG', dica: 'Gorila que lançou um dos primeiros arcades de sucesso' },
    { palavra: 'PACMAN', dica: 'Personagem amarelo que come pastilhas em labirintos' },
    { palavra: 'MEGAMAN', dica: 'Robô azul que enfrenta vários mestres de fase' },
    { palavra: 'STREETFIGHTER', dica: 'Clássico jogo de luta com Ryu e Ken' },
    { palavra: 'TETRIS', dica: 'Quebra-cabeça de blocos que caem do topo da tela' }
  ];

  const [palavraAtual, setPalavraAtual] = useState('');
  const [dicaAtual, setDicaAtual] = useState('');
  const [letrasReveladas, setLetrasReveladas] = useState([]);
  const [letrasErradas, setLetrasErradas] = useState([]);
  const [erros, setErros] = useState(0);
  const [letraDigitada, setLetraDigitada] = useState('');
  const [jogoTerminado, setJogoTerminado] = useState(false);
  const [ganhou, setGanhou] = useState(false);
  const [palavrasUsadas, setPalavrasUsadas] = useState([]);

  const sortearPalavra = () => {
    let palavrasDisponiveis = palavrasEDicas.filter(item => !palavrasUsadas.includes(item.palavra));

    if (palavrasDisponiveis.length === 0) {
      palavrasDisponiveis = palavrasEDicas;
      setPalavrasUsadas([]);
    }

    const indiceAleatorio = Math.floor(Math.random() * palavrasDisponiveis.length);
    const itemSelecionado = palavrasDisponiveis[indiceAleatorio];

    setPalavraAtual(itemSelecionado.palavra);
    setDicaAtual(itemSelecionado.dica);
    setPalavrasUsadas(prev => [...prev, itemSelecionado.palavra]);
  };

  const iniciarJogo = () => {
    sortearPalavra();
    setLetrasReveladas([]);
    setLetrasErradas([]);
    setErros(0);
    setLetraDigitada('');
    setJogoTerminado(false);
    setGanhou(false);
  };

  const verificarLetra = () => {
    if (!letraDigitada || letraDigitada.length !== 1) {
      return;
    }

    const letra = letraDigitada.toUpperCase();

    if (letrasReveladas.includes(letra) || letrasErradas.includes(letra)) {
      setLetraDigitada('');
      return;
    }

    if (palavraAtual.includes(letra)) {
      setLetrasReveladas(prev => [...prev, letra]);
    } else {
      setLetrasErradas(prev => [...prev, letra]);
      setErros(prev => prev + 1);
    }

    setLetraDigitada('');
  };

  useEffect(() => {
    if (palavraAtual) {
      const todasLetrasReveladas = palavraAtual.split('').every(letra => letrasReveladas.includes(letra));
      if (todasLetrasReveladas) {
        setGanhou(true);
        setJogoTerminado(true);
      }

      if (erros >= 6) {
        setGanhou(false);
        setJogoTerminado(true);
      }
    }
  }, [letrasReveladas, erros, palavraAtual]);

  useEffect(() => {
    iniciarJogo();
  }, []);

  const renderizarPalavra = () => {
    return palavraAtual.split('').map((letra) =>
      letrasReveladas.includes(letra) ? letra : '_'
    ).join(' ');
  };

  const BonecoDaForca = ({ erros }) => {
    const desenhos = [
      `   +---+
   |   |
   |    
   |    
   |    
   |
=========`,
      `   +---+
   |   |
   |   O
   |    
   |    
   |
=========`,
      `   +---+
   |   |
   |   O
   |   |
   |    
   |
=========`,
      `   +---+
   |   |
   |   O
   |  /|
   |    
   |
=========`,
      `   +---+
   |   |
   |   O
   |  /|\\
   |    
   |
=========`,
      `   +---+
   |   |
   |   O
   |  /|\\
   |  / 
   |
=========`,
      `   +---+
   |   |
   |   O
   |  /|\\
   |  / \\
   |
=========`
    ];

    return <Text style={styles.forca}>{desenhos[erros] || desenhos[6]}</Text>;
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🎯 Jogo da Forca</Text>

      <BonecoDaForca erros={erros} />

      <Text style={styles.errors}>Erros: {erros}/6</Text>

      <View style={styles.hint}>
        <Text>💡 <Text style={{ fontWeight: 'bold' }}>Dica:</Text> {dicaAtual}</Text>
      </View>

      <View style={styles.wordContainer}>
        <Text style={styles.word}>{renderizarPalavra()}</Text>
      </View>

      {letrasErradas.length > 0 && (
        <View style={styles.wrongLetters}>
          <Text>❌ Letras erradas: {letrasErradas.join(', ')}</Text>
        </View>
      )}

      {!jogoTerminado && (
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={letraDigitada}
            onChangeText={setLetraDigitada}
            placeholder="Digite uma letra"
            maxLength={1}
          />
          <TouchableOpacity style={styles.button} onPress={verificarLetra}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>Tentar</Text>
          </TouchableOpacity>
        </View>
      )}

      {jogoTerminado && (
        <View style={styles.gameOverContainer}>
          <Text style={[styles.result, { color: ganhou ? '#27ae60' : '#e74c3c' }]}>
            {ganhou ? '🎉 Parabéns! Você ganhou!' : '😢 Você perdeu!'}
          </Text>
          <Text style={styles.wordReveal}>
            A palavra era: <Text style={{ color: '#3498db', fontWeight: 'bold' }}>{palavraAtual}</Text>
          </Text>
          <TouchableOpacity style={styles.restartButton} onPress={iniciarJogo}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>🔄 Jogar Novamente</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 28,
    color: '#2c3e50',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  forca: {
    fontSize: 16,
    fontFamily: 'monospace',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    marginVertical: 20,
    color: '#2c3e50',
  },
  errors: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  hint: {
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#bbdefb',
    marginVertical: 20,
  },
  wordContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginVertical: 20,
  },
  word: {
    fontSize: 24,
    letterSpacing: 6,
    textAlign: 'center',
    color: '#2c3e50',
    fontFamily: 'monospace',
  },
  wrongLetters: {
    backgroundColor: '#ffebee',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ffcdd2',
    marginVertical: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 20,
    alignItems: 'center',
  },
  input: {
    fontSize: 20,
    padding: 10,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    width: 60,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  button: {
    backgroundColor: '#27ae60',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  gameOverContainer: {
    marginTop: 30,
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  result: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  wordReveal: {
    marginVertical: 10,
    fontSize: 16,
  },
  restartButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
  },
});

export default JogoDaForca;