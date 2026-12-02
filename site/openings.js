export const openings=[
['Italiana','w','C50','e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3','Desarrolla el alfil hacia f7 y prepara el centro.','Centro y desarrollo'],
['Española (Ruy López)','w','C60','e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7','Presiona el caballo de c6 y prepara el enroque.','Presión posicional'],
['Escocesa','w','C45','e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nc3','Abre el centro pronto y desarrolla con actividad.','Centro abierto'],
['Gambito de dama','w','D06','d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O','Presiona d5 y desarrolla las piezas.','Control central'],
['Sistema Londres','w','D02','d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3 Nc6 Nbd2','Construye una estructura sólida con el alfil fuera de la cadena.','Estructura sólida'],
['Ataque indio de rey','w','A07','Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O Nbd2','Desarrolla por fianchetto y prepara e4.','Fianchetto'],
['Inglesa','w','A20','c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2','Controla d5 desde el flanco.','Juego flexible'],
['Siciliana Najdorf','b','B90','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6','Ataca el centro de forma asimétrica; a6 evita Nb5.','Contragolpe'],
['Siciliana Dragón','b','B70','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7','Desarrolla el alfil por g7 para presionar la diagonal larga.','Fianchetto'],
['Caro-Kann clásica','b','B18','e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6','Desarrolla el alfil antes de cerrar con e6.','Defensa sólida'],
['Francesa avanzada','b','C02','e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6','Ataca la base de la cadena blanca en d4.','Contragolpe central'],
['India de rey','b','E60','d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5','Cede espacio al inicio para contraatacar el centro.','Ataque dinámico'],
['Nimzoindia','b','E20','d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5','Clava el caballo y disputa el control de e4.','Presión estratégica'],
['Escandinava','b','B01','e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6','Disputa el centro desde la primera jugada.','Defensa directa'],
['Pirc','b','B07','e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O','Desarrolla el flanco de rey antes de atacar el centro.','Hipermoderna']
].map(([name,color,eco,moves,description,theme])=>({name,color,eco,moves:moves.split(' '),description,theme}));
