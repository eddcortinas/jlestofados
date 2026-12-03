/* =========================================================
   JL Estofados & Cortinas — tecidos do gerador de orçamento
   A JL não tem tabela de preços: o valor do metro é digitado em cada item
   ("Valor unitário"). Aqui fica só o franzimento das cortinas de tecido:
   o vendedor escolhe de 2,00 a 4,00 (padrão 3,00). Até 2,80 m de altura o
   tecido vai invertido; acima disso vai em pé com emendas e o gerador avisa.
   Para ter coleções com preço, acrescente "colecoes" como na tabela da EDD.
   ========================================================= */
const TABELA_TECIDOS = {
  "Cortina de tecido": {
    "rotulo": "Tecido",
    "franzido": 3.0,
    "franzimentos": [2.0, 2.5, 3.0, 3.3, 3.5, 4.0],
    "alturaInvertido": 2.8,
    "colecoes": []
  },
  "Cortina blackout": {
    "rotulo": "Tecido",
    "franzido": 3.0,
    "franzimentos": [2.0, 2.5, 3.0, 3.3, 3.5, 4.0],
    "alturaInvertido": 2.8,
    "colecoes": []
  }
};
